interface Feature {
  id: number;
  image: string;
  imageAlt: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    id: 1,
    image: "/whytochoose/DDDecision.png",
    imageAlt: "Smart farming app with agricultural data",
    title: "Data-Driven Decisions",
    description: "Real-time weather, market prices, and irrigation intelligence.",
  },
  {
    id: 2,
    image: "/whytochoose/fasterservice.png",
    imageAlt: "Tractor moving fast in a farm field",
    title: "Faster Service Access",
    description: "Book experts, labour and machinery instantly.",
  },
  {
    id: 3,
    image: "/whytochoose/pricing.png",
    imageAlt: "Indian rupee symbol over aerial farm view",
    title: "Transparent Pricing",
    description: "No middlemen. Clear rates and verified providers.",
  },
  {
    id: 4,
    image: "/whytochoose/increasedproductivity.png",
    imageAlt: "Harvester working in golden wheat field",
    title: "Increased Productivity",
    description: "Scientific crop advisory for better yield outcomes.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="w-full bg-[#f0faf4] py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-[#1a2e44] tracking-tight mb-3">
            Why Farmers Choose Agri Product
          </h2>
          <p className="text-[16px] text-gray-500">
            Smarter decisions. Faster services. Better yields.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div key={feature.id} className="flex flex-col group">
              <div className="relative rounded-2xl overflow-hidden mb-5">
                <img
                  src={feature.image}
                  alt={feature.imageAlt}
                  className="w-full h-[220px] object-cover object-center
                             transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute top-3 right-3 w-9 h-9 rounded-full
                              bg-[#16a34a] text-white text-[15px] font-bold
                              flex items-center justify-center shadow-md"
                >
                  {feature.id}
                </div>
              </div>
              <div className="w-10 h-[3px] bg-[#16a34a] rounded-full mb-4" />
              <h3 className="text-[17px] font-bold text-[#1a2e44] leading-snug mb-2">
                {feature.title}
              </h3>
              <p className="text-[14px] text-gray-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}