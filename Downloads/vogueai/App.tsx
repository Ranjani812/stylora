import React, { useState, useRef } from 'react';
import {
  Upload, Sparkles, ArrowLeft, Loader2, CheckCircle2,
  ShoppingBag, ArrowRight, AlertCircle, Download, X
} from 'lucide-react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import Login from './components/Login';
import { COLLECTIONS, SAMPLE_SILHOUETTES } from './constants';
import { Garment, FittingStep } from './types';
import { applyVirtualTryOn } from './services/geminiService';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [step, setStep] = useState<FittingStep>('HOME');
  const [bag, setBag] = useState<Garment[]>([]);
  const [silhouette, setSilhouette] = useState<string | null>(null);
  const [silhouetteIsUrl, setSilhouetteIsUrl] = useState(false);
  const [selectedGarment, setSelectedGarment] = useState<Garment | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogin = () => setIsAuthenticated(true);

  const handleLogout = () => {
    setIsAuthenticated(false);
    setBag([]);
    resetAll();
  };

  const toggleBag = (garment: Garment) => {
    setBag(prev =>
      prev.find(item => item.id === garment.id)
        ? prev.filter(item => item.id !== garment.id)
        : [...prev, garment]
    );
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setSilhouette(reader.result as string);
      setSilhouetteIsUrl(false);
      setStep('FITTING');
    };
    reader.readAsDataURL(file);
  };

  /**
   * FIX: When user picks a sample silhouette (URL), we convert it to base64
   * before sending to the API, ensuring the silhouette is always inlineData.
   */
  const handleSampleSilhouette = async (url: string) => {
    setSilhouette(url); // show preview immediately
    setSilhouetteIsUrl(true);
    setStep('FITTING');
  };

  /**
   * Core fix for sample URLs: fetch and convert to base64 at try-on time.
   */
  const getSilhouetteBase64 = async (): Promise<string> => {
    if (!silhouette) throw new Error('No silhouette image selected.');

    if (!silhouetteIsUrl) {
      // Already a data URI from FileReader
      return silhouette;
    }

    // It's a remote URL — convert to base64
    const response = await fetch(silhouette);
    if (!response.ok) throw new Error('Failed to load sample silhouette image.');
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error('Failed to read sample image.'));
      reader.readAsDataURL(blob);
    });
  };

  const startVirtualFit = async () => {
    if (!silhouette || !selectedGarment) return;

    setIsProcessing(true);
    setError(null);

    try {
      const silhouetteBase64 = await getSilhouetteBase64();
      const result = await applyVirtualTryOn(
        silhouetteBase64,
        selectedGarment.description,
        selectedGarment.imageUrl
      );
      setResultImage(result);
      setStep('RESULT');
    } catch (err: any) {
      setError(err.message || 'Failed to process the fit. Please check your API key.');
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadResult = () => {
    if (!resultImage) return;
    const a = document.createElement('a');
    a.href = resultImage;
    a.download = `vogueai-outfit-${Date.now()}.png`;
    a.click();
  };

  const resetAll = () => {
    setSilhouette(null);
    setSilhouetteIsUrl(false);
    setSelectedGarment(null);
    setResultImage(null);
    setStep('HOME');
    setError(null);
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen selection:bg-black selection:text-white bg-white">
      <Header
        cartCount={bag.length}
        onNavigate={(newStep) => {
          if (newStep === 'UPLOAD' && bag.length === 0) setStep('COLLECTION');
          else setStep(newStep);
        }}
        onLogout={handleLogout}
      />

      <main className={`${step === 'HOME' ? '' : 'max-w-[1440px] mx-auto px-6 md:px-10 pt-32'}`}>

        {/* ── STEP 1: HOME ── */}
        {step === 'HOME' && (
          <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=2500&auto=format&fit=crop"
                alt="Haute Couture"
                className="w-full h-full object-cover grayscale opacity-90 animate-slow-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/40 to-transparent" />
            </div>

            <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 w-full">
              <div className="max-w-2xl animate-in fade-in slide-in-from-left-12 duration-1000">
                <div className="flex items-center gap-4 mb-12">
                  <div className="bg-black p-2.5 rounded-sm">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-gray-500">Maison of Digital Intelligence</span>
                </div>

                <h1 className="text-[5rem] md:text-[7rem] lg:text-[8.5rem] serif leading-[0.85] mb-12 tracking-tight text-black">
                  Refined <br />
                  <span className="italic font-extralight text-gray-400">Silhouettes</span>, <br />
                  Instantly.
                </h1>

                <p className="text-gray-500 text-sm leading-relaxed max-w-sm mb-16 font-light">
                  Experience neural draping. Our virtual atelier captures every print, pattern, and stitch from your Selection Bag with high fidelity.
                </p>

                <div className="flex flex-wrap items-center gap-8 md:gap-16">
                  <button
                    onClick={() => setStep('COLLECTION')}
                    className="bg-black text-white px-10 md:px-12 py-5 md:py-6 rounded-full text-[11px] font-bold uppercase tracking-[0.3em] flex items-center gap-5 hover:bg-gray-800 transition-all group shadow-2xl hover:shadow-black/20 active:scale-95"
                  >
                    Archive Studio
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-3" />
                  </button>

                  <button
                    onClick={() => setStep('UPLOAD')}
                    className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400 hover:text-black transition-all border-b border-transparent hover:border-black pb-1.5"
                  >
                    Atelier Studio
                  </button>
                </div>
              </div>
            </div>

            <div className="absolute bottom-12 left-10 flex items-center gap-8">
              <div className="h-[1px] w-16 bg-gray-200" />
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-300">EST. MMXXIV VOGUE AI</span>
            </div>
          </section>
        )}

        {/* ── STEP 2: ARCHIVE STUDIO ── */}
        {step === 'COLLECTION' && (
          <section className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-8">
              <div className="max-w-xl">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.5em] mb-4">The Curated Archives</p>
                <h1 className="text-6xl md:text-8xl font-medium tracking-tighter serif mb-8">Archive <span className="italic text-gray-300">Studio</span></h1>
                <p className="text-gray-400 text-sm leading-relaxed max-w-sm font-light">
                  Browse our archival selections. Each pattern and print is preserved for your digital fitting.
                </p>
              </div>
              {bag.length > 0 && (
                <button
                  onClick={() => setStep('UPLOAD')}
                  className="group flex items-center gap-4 bg-black text-white px-10 py-5 rounded-[2rem] text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-gray-800 transition-all shadow-2xl active:scale-95 shrink-0"
                >
                  Selection Bag ({bag.length}) <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 md:gap-x-12 gap-y-16 md:gap-y-24">
              {COLLECTIONS.map(garment => (
                <ProductCard
                  key={garment.id}
                  garment={garment}
                  isAdded={bag.some(item => item.id === garment.id)}
                  onToggleBag={toggleBag}
                />
              ))}
            </div>
          </section>
        )}

        {/* ── STEP 3: UPLOAD / SELECTION BAG ── */}
        {step === 'UPLOAD' && (
          <div className="max-w-[1300px] mx-auto animate-in fade-in zoom-in-[0.98] duration-1000">
            <div className="text-center mb-16 md:mb-24">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.5em] mb-4">Maison Atelier</p>
              <h2 className="text-5xl md:text-7xl serif mb-8 tracking-tighter">Your Selection Bag</h2>
              <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed font-light">
                Upload your silhouette to begin the high-precision fitting.
                Our AI captures the patterns and prints from your selection.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-stretch">
              {/* Upload zone */}
              <div className="bg-[#fcfcfc] p-10 md:p-20 rounded-[3.5rem] border border-gray-100/80 flex flex-col min-h-[550px] shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-black/[0.02] rounded-full -mr-32 -mt-32 transition-transform duration-1000 group-hover:scale-110" />
                <h3 className="text-[11px] font-bold uppercase tracking-[0.4em] mb-12 md:mb-16 flex items-center gap-5 text-black">
                  <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white text-[10px]">1</div>
                  Silhouette Capture
                </h3>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 border border-gray-100 rounded-[2.5rem] bg-white flex flex-col items-center justify-center cursor-pointer hover:border-black hover:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.12)] transition-all duration-700 group/zone relative overflow-hidden min-h-[200px]"
                >
                  <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-50 rounded-full flex items-center justify-center group-hover/zone:scale-110 group-hover/zone:bg-black transition-all duration-700 mb-6 md:mb-8 shadow-sm">
                    <Upload className="w-7 h-7 md:w-8 md:h-8 text-gray-400 group-hover/zone:text-white" strokeWidth={1} />
                  </div>
                  <p className="text-[13px] font-bold uppercase tracking-[0.3em] text-gray-400 group-hover/zone:text-black transition-colors">Capture or Upload</p>
                  <p className="text-[10px] text-gray-300 mt-4 uppercase tracking-[0.1em] font-medium text-center px-8">Your image will be mapped with the exact print from your selection</p>
                  <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
                </div>

                <div className="mt-10 md:mt-16">
                  <p className="text-[9px] text-gray-300 font-bold uppercase tracking-[0.4em] mb-6 md:mb-8 text-center">Reference Models</p>
                  <div className="flex justify-center gap-4 md:gap-6">
                    {SAMPLE_SILHOUETTES.map((url, i) => (
                      <button
                        key={i}
                        onClick={() => handleSampleSilhouette(url)}
                        className="w-14 h-20 md:w-16 md:h-24 rounded-2xl overflow-hidden border border-gray-100 hover:border-black hover:scale-110 transition-all shadow-md active:scale-95 group/sample"
                      >
                        <img src={url} className="w-full h-full object-cover transition-transform group-hover/sample:scale-125" alt={`Model ${i + 1}`} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bag */}
              <div className="bg-[#fcfcfc] p-10 md:p-20 rounded-[3.5rem] border border-gray-100/80 flex flex-col min-h-[550px] shadow-sm">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.4em] mb-12 md:mb-16 flex items-center gap-5 text-black">
                  <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white text-[10px]">2</div>
                  Selected Archivals
                </h3>
                <div className="grid grid-cols-2 gap-6 md:gap-10 overflow-y-auto max-h-[500px] pr-2 custom-scrollbar flex-1">
                  {bag.length > 0 ? (
                    bag.map(item => (
                      <div key={item.id} className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden group shadow-xl hover:shadow-2xl transition-all duration-1000">
                        <img src={item.imageUrl} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-[2000ms]" alt={item.name} />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/40 to-transparent p-6 md:p-8">
                          <p className="text-[9px] text-gray-400 uppercase font-bold tracking-[0.4em] mb-1 md:mb-2">{item.category}</p>
                          <p className="text-sm md:text-base text-white font-medium truncate serif leading-none">{item.name}</p>
                        </div>
                        <button
                          onClick={() => toggleBag(item)}
                          className="absolute top-4 right-4 md:top-6 md:right-6 bg-white/10 backdrop-blur-2xl hover:bg-white text-white hover:text-black w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all border border-white/20"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-2 flex flex-col items-center justify-center py-16 md:py-24 opacity-20 text-center">
                      <ShoppingBag className="w-16 h-16 mb-8" strokeWidth={0.5} />
                      <p className="text-[11px] font-bold uppercase tracking-[0.4em]">Selection bag is empty</p>
                      <button onClick={() => setStep('COLLECTION')} className="mt-8 text-[10px] font-bold uppercase tracking-[0.4em] border-b border-black pb-2 hover:opacity-50 transition-all">
                        Archive Studio
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── STEP 4: FITTING STUDIO ── */}
        {step === 'FITTING' && silhouette && (
          <div className="animate-in fade-in slide-in-from-right-12 duration-1000">
            <div className="flex flex-col lg:flex-row gap-16 md:gap-32">
              {/* Silhouette preview */}
              <div className="lg:w-[55%]">
                <div className="relative aspect-[3/4.2] bg-[#f9f9f9] rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-[0_80px_150px_-40px_rgba(0,0,0,0.15)] border border-gray-100 p-2 md:p-3">
                  <div className="w-full h-full rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden relative bg-white">
                    {isProcessing ? (
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/95 backdrop-blur-2xl px-8 md:px-12 text-center">
                        <div className="relative w-24 h-24 md:w-32 md:h-32 mb-10 md:mb-12">
                          <div className="absolute inset-0 border-[4px] border-gray-50 rounded-full"></div>
                          <div className="absolute inset-0 border-[4px] border-black border-t-transparent rounded-full animate-spin"></div>
                        </div>
                        <p className="text-[12px] font-bold uppercase tracking-[0.5em] text-black animate-pulse">Generating Outfit Check</p>
                        <p className="text-[10px] text-gray-400 mt-4 max-w-xs font-light italic">Ensuring high accuracy of the chosen outfit details...</p>
                        <div className="mt-8 flex items-center gap-3 px-6 py-2.5 bg-emerald-50 rounded-full border border-emerald-100 shadow-sm">
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                          <span className="text-[10px] text-emerald-600 font-bold tracking-[0.3em] uppercase">Fidelity Locked</span>
                        </div>
                      </div>
                    ) : (
                      <img src={silhouette} className="w-full h-full object-cover animate-in fade-in zoom-in-95 duration-[1500ms]" alt="Your silhouette" />
                    )}
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="lg:w-[45%] flex flex-col pt-4 md:pt-16">
                <div className="flex items-center gap-6 md:gap-8 mb-16 md:mb-20">
                  <button onClick={() => setStep('UPLOAD')} className="p-3 md:p-4 hover:bg-black hover:text-white rounded-full transition-all border border-gray-100 group shrink-0">
                    <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 transition-transform group-hover:-translate-x-1" />
                  </button>
                  <div>
                    <p className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.5em] mb-2">Virtual Atelier</p>
                    <h2 className="text-4xl md:text-5xl serif tracking-tight">Precision Fitting</h2>
                  </div>
                </div>

                {bag.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center py-16 opacity-40">
                    <ShoppingBag className="w-16 h-16 mb-6" strokeWidth={0.5} />
                    <p className="text-[11px] font-bold uppercase tracking-[0.4em] mb-6">Bag is empty</p>
                    <button onClick={() => setStep('COLLECTION')} className="text-[10px] font-bold uppercase tracking-[0.4em] border-b border-black pb-2">
                      Add Items
                    </button>
                  </div>
                ) : (
                  <div className="space-y-8 flex-1">
                    <div className="flex justify-between items-end border-b border-gray-100 pb-4">
                      <p className="text-[11px] font-bold uppercase tracking-[0.4em] text-gray-400">Apply Bag Selection</p>
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-200">{bag.length} Items</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 md:gap-8">
                      {bag.map(item => (
                        <button
                          key={item.id}
                          onClick={() => setSelectedGarment(item)}
                          className={`relative aspect-[4/5.5] rounded-[1.5rem] md:rounded-[2rem] overflow-hidden border-2 transition-all duration-500 ${
                            selectedGarment?.id === item.id
                              ? 'border-black scale-[0.93] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.2)] ring-[8px] md:ring-[16px] ring-black/5'
                              : 'border-transparent opacity-40 hover:opacity-100 hover:scale-105'
                          }`}
                        >
                          <img src={item.imageUrl} className="w-full h-full object-cover" alt={item.name} />
                          {selectedGarment?.id === item.id && (
                            <div className="absolute top-3 right-3 md:top-5 md:right-5 bg-black rounded-full p-2 md:p-2.5 shadow-2xl border border-white/20 animate-in zoom-in">
                              <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4 text-white" />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Error display */}
                {error && (
                  <div className="mt-8 p-6 bg-red-50 rounded-2xl border border-red-100 flex items-start gap-4 animate-in slide-in-from-bottom-4 duration-500">
                    <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-red-600 mb-1">Fitting Error</p>
                      <p className="text-xs text-red-500 leading-relaxed">{error}</p>
                    </div>
                  </div>
                )}

                {selectedGarment && (
                  <div className="mt-10 md:mt-16 glass-card p-8 md:p-12 rounded-[3.5rem] animate-in slide-in-from-bottom-12 duration-1000 shadow-2xl relative overflow-hidden">
                    <div className="flex gap-6 md:gap-8 items-center mb-8 md:mb-12">
                      <div className="w-20 h-20 md:w-28 md:h-28 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden flex-shrink-0 shadow-2xl border-4 border-white">
                        <img src={selectedGarment.imageUrl} className="w-full h-full object-cover" alt={selectedGarment.name} />
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.4em] mb-2 md:mb-3">Syncing Graphics</p>
                        <h4 className="serif text-2xl md:text-3xl mb-2 md:mb-3 text-black leading-none">{selectedGarment.name}</h4>
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                          <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-[0.2em] md:tracking-[0.3em]">Print Replication Ready</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={startVirtualFit}
                      disabled={isProcessing}
                      className="w-full py-6 md:py-7 bg-black text-white rounded-[2rem] text-[11px] md:text-[13px] font-bold uppercase tracking-[0.3em] md:tracking-[0.5em] flex items-center justify-center gap-4 md:gap-5 hover:bg-gray-800 transition-all shadow-2xl active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed group/btn"
                    >
                      {isProcessing ? (
                        <><Loader2 className="w-5 h-5 animate-spin" /> CHECKING OUTFIT...</>
                      ) : (
                        <>CHECK OUTFIT <Sparkles className="w-5 h-5 text-amber-400 group-hover/btn:rotate-12 transition-transform" /></>
                      )}
                    </button>
                    <p className="text-[9px] text-gray-400 uppercase tracking-[0.2em] mt-4 md:mt-6 text-center">
                      Powered by Gemini 2.5 Flash Image
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── STEP 5: RESULT ── */}
        {step === 'RESULT' && resultImage && (
          <div className="max-w-7xl mx-auto text-center animate-in fade-in zoom-in-[0.95] duration-1000 pb-32 relative">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.6em] mb-6">Maison Precision Result</p>
            <h2 className="text-6xl md:text-8xl serif mb-12 md:mb-20 tracking-tighter">Outfit <span className="italic text-gray-300">Check</span></h2>

            <div className="relative flex flex-col items-center justify-center gap-12 mb-16 md:mb-20">
              {/* Reference (desktop) */}
              <div className="hidden xl:flex absolute left-0 top-1/2 -translate-y-1/2 flex-col items-center gap-6 w-[220px] animate-in slide-in-from-left-8 duration-1000">
                <p className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.4em]">Reference Item</p>
                <div className="aspect-[3/4] w-full rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-xl p-2 bg-white">
                  <img src={selectedGarment?.imageUrl} className="w-full h-full object-cover rounded-[2rem]" alt="Reference garment" />
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full border border-gray-100">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  <span className="text-[8px] font-bold uppercase tracking-widest text-gray-500">Pattern Verified</span>
                </div>
              </div>

              {/* Main result */}
              <div className="relative aspect-[3/4.2] w-full max-w-[500px] md:max-w-[650px] bg-white rounded-[3rem] md:rounded-[5rem] overflow-hidden shadow-[0_120px_250px_-50px_rgba(0,0,0,0.3)] border-[4px] md:border-[6px] border-white p-1.5 md:p-2 z-10">
                <div className="w-full h-full rounded-[2.5rem] md:rounded-[4.5rem] overflow-hidden relative shadow-inner bg-gray-50">
                  <img src={resultImage} className="w-full h-full object-cover animate-in fade-in duration-[2s]" alt="Outfit check result" />
                  <div className="absolute top-8 md:top-12 left-1/2 -translate-x-1/2">
                    <span className="bg-black/95 backdrop-blur-3xl text-white text-[10px] md:text-[11px] font-bold uppercase tracking-[0.4em] md:tracking-[0.5em] px-6 md:px-10 py-4 md:py-5 rounded-full flex items-center gap-3 md:gap-4 shadow-2xl border border-white/20 animate-in slide-in-from-top-8 duration-1000 whitespace-nowrap">
                      <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-amber-400" /> ATELIER VERIFIED
                    </span>
                  </div>
                </div>
              </div>

              {/* Stats (desktop) */}
              <div className="hidden xl:flex absolute right-0 top-1/2 -translate-y-1/2 flex-col items-center gap-6 w-[260px] animate-in slide-in-from-right-8 duration-1000">
                <div className="p-8 bg-[#fcfcfc]/80 backdrop-blur-xl rounded-[3rem] border border-gray-50 text-left space-y-8 w-full shadow-sm">
                  <div>
                    <p className="text-[9px] font-bold text-gray-300 uppercase tracking-[0.4em] mb-2">Sync Status</p>
                    <p className="text-xs font-medium text-black uppercase tracking-widest flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Print Cloned
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-gray-300 uppercase tracking-[0.4em] mb-2">Powered By</p>
                    <p className="text-xs font-medium text-black uppercase tracking-widest flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-500" /> Gemini 2.5 Flash
                    </p>
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-[8px] text-gray-400 leading-relaxed italic">Garment mapped to silhouette via neural draping.</p>
                  </div>
                </div>
              </div>

              {/* Mobile reference */}
              <div className="xl:hidden flex gap-6 mt-4 justify-center">
                <div className="w-24 h-32 rounded-2xl overflow-hidden border border-gray-100 shadow-md flex-shrink-0">
                  <img src={selectedGarment?.imageUrl} className="w-full h-full object-cover" alt="Reference" />
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-10">
              <button
                onClick={downloadResult}
                className="px-10 md:px-16 py-6 md:py-7 bg-white border border-gray-200 text-black rounded-[2rem] text-[11px] md:text-[12px] font-bold uppercase tracking-[0.3em] hover:border-black transition-all shadow-sm hover:shadow-2xl active:scale-95 flex items-center gap-3"
              >
                <Download className="w-4 h-4" /> Save Result
              </button>
              <button
                onClick={() => setStep('FITTING')}
                className="px-10 md:px-16 py-6 md:py-7 bg-white border border-gray-200 text-black rounded-[2rem] text-[11px] md:text-[12px] font-bold uppercase tracking-[0.3em] hover:border-black transition-all shadow-sm hover:shadow-2xl active:scale-95"
              >
                Try Other From Bag
              </button>
              <button
                onClick={resetAll}
                className="px-10 md:px-16 py-6 md:py-7 bg-black text-white rounded-[2rem] text-[11px] md:text-[12px] font-bold uppercase tracking-[0.3em] hover:bg-gray-800 transition-all shadow-2xl active:scale-95"
              >
                Exit Atelier
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className={`mt-40 md:mt-60 pb-20 md:pb-32 border-t border-gray-50 max-w-[1440px] mx-auto pt-20 md:pt-32 px-6 md:px-10 ${step === 'HOME' ? 'hidden' : ''}`}>
        <div className="flex flex-col items-center border-t border-gray-50 pt-10 md:pt-16">
          <p className="text-[10px] text-gray-200 font-bold uppercase tracking-[0.6em] text-center">
            © MMXXIV VOGUEAI STUDIO. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
