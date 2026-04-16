import { motion } from 'motion/react';
import { Hammer, Ruler, Zap, PenTool as Tool } from 'lucide-react';

const tools = [
  { name: 'Milwaukee Tools', desc: 'Utilizamos las mejores marcas para cortes precisos y duraderos.', icon: <Hammer size={24} /> },
  { name: 'Construcción Reforzada', desc: 'Estructuras robustas diseñadas para perdurar en el tiempo.', icon: <Zap size={24} /> },
  { name: 'Estilo Americano', desc: 'Técnicas de carpintería importadas para máxima calidad.', icon: <Tool size={24} /> },
  { name: 'Medición de Precisión', desc: 'Ajuste perfecto garantizado en cada instalación.', icon: <Ruler size={24} /> },
];

export default function Team() {
  return (
    <section id="equipo" className="py-32 bg-rich-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2">
            <span className="text-wood font-medium tracking-[0.3em] uppercase text-xs block mb-4">Nuestro Proceso</span>
            <h2 className="text-5xl font-light mb-8 italic">Calidad de Élite <br /><span className="serif text-wood not-italic">Milwaukee & Estilo Americano</span></h2>
            <p className="text-gray-400 mb-10 leading-relaxed font-light italic">
              We use the top brands like Milwaukee to cut and build the cabinets. We use a style from the United States where the cabinet should be able to sand it to a two-story house. Hello everyone.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {tools.map((item) => (
                <div key={item.name} className="p-6 bg-charcoal border border-white/5 rounded-xl">
                  <div className="text-wood mb-4">{item.icon}</div>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-2">{item.name}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2 relative">
             <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
               <img 
                 src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=1000" 
                 alt="Carpentry Team" 
                 className="w-full h-full object-cover"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-rich-black/20"></div>
             </div>
             {/* Decorative box */}
             <div className="absolute -top-10 -right-10 w-64 h-64 border border-wood/20 z-0"></div>
             <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-wood/5 z-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
