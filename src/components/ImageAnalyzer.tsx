import React, { useState, useRef } from 'react';
import { Camera, Upload, Loader2, Sparkles, CheckCircle2 } from 'lucide-react';
import { analyzeImage } from '../services/gemini';
import { motion, AnimatePresence } from 'motion/react';

export default function ImageAnalyzer() {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setLoading(true);
    const base64Data = image.split(',')[1];
    const prompt = "Analiza este espacio y sugiere el mejor diseño de carpintería a medida (puede ser un closet, cocina o bar). Indica qué tipo de madera y estilo (moderno, clásico, minimalista) le quedaría mejor.";
    const analysis = await analyzeImage(base64Data, prompt);
    setResult(analysis);
    setLoading(false);
  };

  return (
    <section id="analizador" className="py-32 bg-charcoal">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-wood font-medium tracking-[0.3em] uppercase text-xs block mb-4">Inteligencia Artificial</span>
            <h2 className="text-5xl font-light mb-8 leading-tight">
              Diseño <span className="serif italic text-wood">Inteligente</span> para tu Hogar
            </h2>
            <p className="text-gray-400 mb-8 italic text-lg font-light leading-relaxed">
              Sube una foto de tu espacio vacío o de un proyecto que desees renovar. Nuestra IA líder analizará la estructura y te sugerirá el diseño de carpintería perfecto basado en las últimas tendencias de lujo.
            </p>
            
            <div className="space-y-4 mb-10">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-wood shrink-0 mt-1" size={18} />
                <p className="text-sm text-gray-300">Análisis instantáneo de dimensiones y estilo.</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-wood shrink-0 mt-1" size={18} />
                <p className="text-sm text-gray-300">Sugerencias de maderas y acabados premium.</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-wood shrink-0 mt-1" size={18} />
                <p className="text-sm text-gray-300">Base para una cotización más precisa.</p>
              </div>
            </div>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-8 py-4 border border-wood text-wood hover:bg-wood hover:text-white transition-all duration-300 flex items-center gap-3 uppercase font-bold tracking-widest text-xs"
            >
              <Upload size={18} />
              Subir Foto del Espacio
            </button>
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>

          <div className="relative">
            <div className="luxury-card p-4 aspect-[4/3] flex flex-col items-center justify-center bg-rich-black/50 border-dashed border-2 border-white/10 group">
              {image ? (
                <div className="relative w-full h-full">
                  <img
                    src={image}
                    alt="Preview"
                    className="w-full h-full object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      onClick={() => setImage(null)}
                      className="text-white bg-red-600 px-4 py-2 rounded-full text-xs font-bold"
                    >
                      Remover
                    </button>
                  </div>
                  {!result && (
                    <button
                      onClick={handleAnalyze}
                      disabled={loading}
                      className="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 bg-wood text-white rounded-full flex items-center gap-2 font-bold shadow-xl hover:scale-105 active:scale-95 transition-all"
                    >
                      {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
                      {loading ? "Analizando..." : "Analizar con IA"}
                    </button>
                  )}
                </div>
              ) : (
                <>
                  <Camera size={64} className="text-gray-700 mb-6 group-hover:text-wood transition-colors" />
                  <p className="text-gray-500 font-medium">Arrastra o selecciona una foto</p>
                </>
              )}
            </div>

            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -bottom-10 -right-10 lg:-right-20 bg-charcoal border border-wood/30 p-8 shadow-2xl max-w-sm rounded-xl z-20 backdrop-blur-xl"
                >
                  <div className="flex items-center gap-2 mb-4 text-wood">
                    <Sparkles size={18} />
                    <span className="font-bold text-xs uppercase tracking-widest">Sugerencia Oakvera</span>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed italic">
                    {result}
                  </p>
                  <button 
                    onClick={() => setResult(null)}
                    className="mt-6 text-[10px] uppercase font-bold tracking-widest text-gray-500 hover:text-white"
                  >
                    Cerrar Análisis
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
