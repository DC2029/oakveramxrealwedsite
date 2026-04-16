import { motion } from 'motion/react';
import { LayoutGrid, GlassWater, Utensils, ShieldCheck, PenTool, Wind, Heart } from 'lucide-react';

const services = [
  {
    title: 'Closets & Vestidores',
    description: 'Aprovechamiento máximo del espacio con herrajes de última generación y acabados premium.',
    icon: <LayoutGrid className="w-10 h-10 text-wood" />,
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Bares de Lujo',
    description: 'Elegancia y funcionalidad para tus momentos sociales. Barras, cavas y sistemas de iluminación.',
    icon: <GlassWater className="w-10 h-10 text-wood" />,
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Cocinas de Autor',
    description: 'Diseño integral enfocado en la ergonomía, durabilidad y la estética vanguardista.',
    icon: <Utensils className="w-10 h-10 text-wood" />,
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800'
  }
];

const values = [
  { title: 'Materiales Premium', icon: <ShieldCheck />, desc: 'Maderas selectas y herrajes europeos.' },
  { title: 'Diseño 3D', icon: <PenTool />, desc: 'Visualiza tu proyecto antes de fabricar.' },
  { title: 'Instalación Limpia', icon: <Wind />, desc: 'Cuidado extremo en los detalles del montaje.' },
  { title: 'Garantía Total', icon: <Heart />, desc: 'Respaldo absoluto en cada pieza.' }
];

export default function Services() {
  return (
    <section id="servicios" className="py-32 bg-rich-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <span className="text-wood font-medium tracking-[0.3em] uppercase text-xs block mb-4">Nuestra Especialidad</span>
          <h2 className="text-5xl md:text-6xl font-light mb-6">Excelencia en <span className="serif italic text-wood">Cada Detalle</span></h2>
          <div className="w-24 h-1 bg-wood mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="luxury-card group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-rich-black/40 group-hover:bg-rich-black/20 transition-colors"></div>
                <div className="absolute top-6 left-6 bg-rich-black/80 backdrop-blur-md p-4 rounded-full">
                  {service.icon}
                </div>
              </div>
              <div className="p-10">
                <h3 className="text-xl font-serif mb-4 leading-tight">{service.title}</h3>
                <p className="text-sm text-[#a0a0a0] leading-[1.4]">{service.description}</p>
                <div className="mt-8 flex items-center text-wood font-bold text-[10px] uppercase tracking-widest group-hover:gap-4 transition-all duration-300">
                  Saber Más <ChevronRight size={14} className="ml-2" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={value.title} className="text-center p-8 bg-charcoal/30 border border-white/5 h-full flex flex-col items-center justify-center">
              <div className="text-wood mb-4 scale-125">
                 {/* Lucide icons are handled correctly in Component mapping or direct usage */}
                 {value.icon}
              </div>
              <h4 className="font-bold text-sm uppercase tracking-widest mb-2">{value.title}</h4>
              <p className="text-xs text-gray-500">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChevronRight({ size, className }: { size: number; className?: string }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}
