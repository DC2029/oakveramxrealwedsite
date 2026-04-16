import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { ShaderAnimation } from './ui/shader-animation';

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Dynamic Shader Background */}
      <div className="absolute inset-0 z-0">
        <ShaderAnimation />
        <div className="absolute inset-0 bg-rich-black/60 bg-gradient-to-r from-rich-black via-rich-black/40 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="text-wood font-medium tracking-[4px] uppercase text-[12px] block mb-4">
            Carpintería de Autor
          </span>
          <h1 className="text-5xl md:text-[56px] font-serif leading-[1.1] mb-8 font-normal">
            Closets, Bares y <br />
            Cocinas a Medida
          </h1>
          <p className="text-lg text-[#a0a0a0] mb-10 max-w-lg font-light leading-[1.6]">
            Transformamos espacios con diseños personalizados y acabados de lujo. Calidad artesanal para los proyectos más exigentes.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a
              href="#contacto"
              className="btn-primary"
            >
              Cotizar Proyecto
            </a>
            <a
              href="#whatsapp"
              className="btn-outline"
            >
              WhatsApp
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-8 items-center">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#a67c52] opacity-80">
              <div className="w-1.5 h-1.5 rounded-full bg-wood"></div> Materiales Premium
            </div>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#a67c52] opacity-80">
              <div className="w-1.5 h-1.5 rounded-full bg-wood"></div> Instalación Limpia
            </div>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-[#a67c52] opacity-80">
              <div className="w-1.5 h-1.5 rounded-full bg-wood"></div> Garantía Total
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats/Badge */}
      <div className="absolute bottom-12 right-0 bg-charcoal p-10 hidden xl:block border-l-4 border-wood">
        <div className="flex gap-12">
          <div>
            <span className="block text-4xl font-bold text-white mb-1">15+</span>
            <span className="text-xs uppercase tracking-widest text-gray-500">Años de Experiencia</span>
          </div>
          <div>
            <span className="block text-4xl font-bold text-white mb-1">500+</span>
            <span className="text-xs uppercase tracking-widest text-gray-500">Proyectos Únicos</span>
          </div>
        </div>
      </div>
    </section>
  );
}
