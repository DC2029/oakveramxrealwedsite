import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

interface Project {
  title: string;
  category: string;
  description: string;
  images: string[];
}

const projects: Project[] = [
  { 
    title: 'Vestidor Royal', 
    category: 'Closets', 
    description: 'Vestidor de gran escala con acabados en roble teñido y sistemas de iluminación automatizados.',
    images: [
      'https://images.unsplash.com/photo-1558211583-030ee62809e1?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  { 
    title: 'Bar Minimalista', 
    category: 'Bares', 
    description: 'Barra de nogal con herrajes ocultos y contra-barra con espejos de bronce.',
    images: [
      'https://images.unsplash.com/photo-1544208450-484969248f76?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  { 
    title: 'Cocina de Autor', 
    category: 'Cocinas', 
    description: 'Cocina integral con isla central de mármol y gabinetes en laca mate color carbón.',
    images: [
      'https://images.unsplash.com/photo-1565183928294-7063f23ce0f8?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  { 
    title: 'Cava de Coleccionista', 
    category: 'Bares', 
    description: 'Cava climatizada con capacidad para 200 botellas, fabricada en cedro rojo.',
    images: [
      'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  { 
    title: 'Walk-in Closet Master', 
    category: 'Closets', 
    description: 'Espacio optimizado con cajoneras de terciopelo y herrajes de extracción total.',
    images: [
      'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1558211583-030ee62809e1?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  { 
    title: 'Cocina Loft', 
    category: 'Cocinas', 
    description: 'Estilo industrial con madera recuperada y estantería abierta de acero.',
    images: [
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&q=80&w=1200'
    ]
  },
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [filter, setFilter] = useState('Todos');

  const filteredProjects = filter === 'Todos' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const openLightbox = (project: Project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
  };

  const closeLightbox = () => {
    setSelectedProject(null);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedProject) return;
    setCurrentImageIndex((prev) => (prev + 1) % selectedProject.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedProject) return;
    setCurrentImageIndex((prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length);
  };

  return (
    <section id="portafolio" className="py-32 bg-rich-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <span className="text-wood font-medium tracking-[4px] uppercase text-[12px] block mb-4 italic">Portafolio</span>
            <h2 className="text-5xl font-serif leading-tight">Proyectos que <br /><span className="text-wood italic">Inspiran</span></h2>
          </div>
          <div className="flex flex-wrap gap-4 mb-4">
            {['Todos', 'Closets', 'Bares', 'Cocinas'].map((f) => (
              <button 
                key={f} 
                onClick={() => setFilter(f)}
                className={`text-[10px] uppercase font-bold tracking-widest px-6 py-2 border ${
                  filter === f ? 'border-wood text-wood' : 'border-white/10 text-[#a0a0a0] hover:text-white'
                } transition-all duration-300`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => openLightbox(project)}
              className="group relative h-[450px] overflow-hidden cursor-pointer bg-charcoal shadow-2xl"
            >
              <img
                src={project.images[0]}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rich-black via-rich-black/10 to-transparent"></div>
              
              <div className="absolute inset-0 flex flex-col justify-end p-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-wood text-[10px] uppercase tracking-[0.2em] font-bold mb-2">
                  {project.category}
                </span>
                <h3 className="text-2xl font-serif text-white mb-2">{project.title}</h3>
                <div className="w-0 group-hover:w-16 h-0.5 bg-wood transition-all duration-500 mb-6"></div>
                <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 size={14} className="text-wood" /> Ver Galería ({project.images.length})
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-rich-black/95 backdrop-blur-xl flex items-center justify-center p-6 lg:p-12"
            onClick={closeLightbox}
          >
            <button 
              onClick={closeLightbox}
              className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors z-[110]"
            >
              <X size={32} />
            </button>

            <div className="relative w-full max-w-6xl h-full flex flex-col lg:flex-row gap-8 items-center justify-center">
              
              {/* Image Container */}
              <div className="flex-1 relative w-full h-[60vh] lg:h-full flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    src={selectedProject.images[currentImageIndex]}
                    alt={selectedProject.title}
                    className="max-w-full max-h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>

                {selectedProject.images.length > 1 && (
                  <>
                    <button 
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-4 bg-black/50 text-white rounded-full hover:bg-wood/80 transition-all border border-white/10"
                    >
                      <ChevronLeft size={24} />
                    </button>
                    <button 
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-4 bg-black/50 text-white rounded-full hover:bg-wood/80 transition-all border border-white/10"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </>
                )}

                {/* Counter */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/50 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase text-white border border-white/10">
                  {currentImageIndex + 1} / {selectedProject.images.length}
                </div>
              </div>

              {/* Info Container */}
              <div className="lg:w-1/3 w-full text-left" onClick={(e) => e.stopPropagation()}>
                <span className="text-wood font-medium tracking-[0.3em] uppercase text-xs block mb-4">
                  {selectedProject.category}
                </span>
                <h2 className="text-4xl font-serif text-white mb-6 uppercase tracking-wider">{selectedProject.title}</h2>
                <div className="w-12 h-1 bg-wood mb-8"></div>
                <p className="text-lg text-[#a0a0a0] font-light leading-relaxed mb-10 italic">
                  "{selectedProject.description}"
                </p>
                
                <div className="grid grid-cols-4 gap-3">
                  {selectedProject.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImageIndex(i)}
                      className={`relative aspect-square overflow-hidden border-2 transition-all ${
                        currentImageIndex === i ? 'border-wood' : 'border-white/10 opacity-50'
                      }`}
                    >
                      <img src={img} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

