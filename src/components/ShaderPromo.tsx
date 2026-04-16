import { ShaderAnimation } from "@/src/components/ui/shader-animation";
import { motion } from "motion/react";

export default function ShaderPromo() {
  return (
    <section className="py-20 px-6 bg-rich-black">
      <div className="max-w-7xl mx-auto">
        <div className="relative flex h-[650px] w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-wood/10 shadow-2xl">
          <ShaderAnimation />
          <div className="absolute inset-0 bg-rich-black/40 backdrop-blur-[2px] pointer-events-none"></div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute z-10 text-center px-4"
          >
            <span className="text-wood font-medium tracking-[0.4em] uppercase text-xs block mb-6">Innovación Oakvera</span>
            <h2 className="text-white text-5xl md:text-7xl leading-none font-serif italic tracking-tighter whitespace-pre-wrap">
              Visualizando el <br />
              <span className="not-italic text-wood font-bold">Futuro del Diseño</span>
            </h2>
            <p className="mt-8 text-gray-400 max-w-lg mx-auto font-light leading-relaxed">
              Utilizamos herramientas de visualización computacional para llevar tus ideas de carpintería a un nivel de precisión y estética sin precedentes.
            </p>
          </motion.div>
          
          {/* Subtle frame accents */}
          <div className="absolute top-10 left-10 w-20 h-20 border-t border-l border-wood/30 pointer-events-none"></div>
          <div className="absolute bottom-10 right-10 w-20 h-20 border-b border-r border-wood/30 pointer-events-none"></div>
        </div>
      </div>
    </section>
  )
}
