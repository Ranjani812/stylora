const GRADIO_SPACE = '/idm-vton';
const HF_API_KEY = process.env.HF_API_KEY;

const getHeaders = () => ({
  'Authorization': `Bearer ${HF_API_KEY}`,
});

// Upload a base64 image to the Gradio space and get back a file path
const uploadToGradio = async (base64DataUri: string, filename: string): Promise<string> => {
  const res = await fetch(base64DataUri);
  const blob = await res.blob();

  const form = new FormData();
  form.append('files', blob, filename);

  const uploadRes = await fetch(`${GRADIO_SPACE}/upload`, {
    method: 'POST',
    headers: getHeaders(),
    body: form,
  });

  if (!uploadRes.ok) throw new Error(`Failed to upload image: ${uploadRes.statusText}`);
  const paths: string[] = await uploadRes.json();
  return paths[0];
};

// Fetch a remote URL and convert to base64 data URI
const urlToBase64 = async (url: string): Promise<string> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch garment image: ${res.statusText}`);
  const blob = await res.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

export const applyVirtualTryOn = async (
  silhouetteBase64: string,
  garmentDescription: string,
  garmentImageUrl: string
): Promise<string> => {

  // Convert garment URL to base64 first
  const garmentBase64 = await urlToBase64(garmentImageUrl);

  // Upload both images to the Gradio space
  const [personPath, garmentPath] = await Promise.all([
    uploadToGradio(silhouetteBase64, 'person.png'),
    uploadToGradio(garmentBase64, 'garment.png'),
  ]);

  // Call the /tryon endpoint with real person + garment
  const predictRes = await fetch(`${GRADIO_SPACE}/call/tryon`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getHeaders() },
    body: JSON.stringify({
      data: [
        // Person image (ImageEditor format)
        {
          background: { path: personPath, meta: { _type: 'gradio.FileData' } },
          layers: [],
          composite: null,
        },
        // Garment image
        { path: garmentPath, meta: { _type: 'gradio.FileData' } },
        // Garment description
        garmentDescription,
        // is_checked (auto-masking)
        true,
        // is_checked_crop
        false,
        // denoise_steps
        30,
        // seed
        42,
      ],
    }),
  });

  if (!predictRes.ok) throw new Error(`IDM-VTON prediction failed: ${predictRes.statusText}`);

  const { event_id } = await predictRes.json();
  if (!event_id) throw new Error('No event_id returned from IDM-VTON.');

  // Poll for the result
  const resultRes = await fetch(`${GRADIO_SPACE}/call/tryon/${event_id}`, {
    headers: getHeaders(),
  });
  if (!resultRes.ok) throw new Error(`Failed to get IDM-VTON result: ${resultRes.statusText}`);

  // Parse SSE stream to get the output
  const text = await resultRes.text();
  const lines = text.split('\n');

  // Check for error event
  const errorIdx = lines.findIndex(l => l.trim() === 'event: error');
  if (errorIdx !== -1) {
    const errData = lines[errorIdx + 1]?.replace('data:', '').trim();
    throw new Error(`IDM-VTON error: ${errData || 'Unknown error. Try a clearer full-body photo.'}`);
  }

  let outputData: any = null;
  for (const line of lines) {
    if (line.startsWith('data:')) {
      try {
        const parsed = JSON.parse(line.slice(5).trim());
        if (Array.isArray(parsed) && parsed.length > 0 && parsed[0]?.path) {
          outputData = parsed;
          break;
        }
      } catch {
        // skip non-JSON lines
      }
    }
  }

  if (!outputData) throw new Error('IDM-VTON did not return an output image. Try a clearer full-body photo.');

  const outputFile = outputData[0];
  const imageUrl = outputFile.url
    ? outputFile.url
    : `https://yisol-idm-vton.hf.space/file=${outputFile.path}`;

  return urlToBase64(imageUrl);
};
