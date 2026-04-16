import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle } from 'lucide-react';

const contactInfo = [
  { icon: <Phone size={20} />, label: 'Teléfono', value: '+52 123 456 7890', href: 'tel:+521234567890' },
  { icon: <Mail size={20} />, label: 'Correo', value: 'contacto@oakvera.mx', href: 'mailto:contacto@oakvera.mx' },
  { icon: <MapPin size={20} />, label: 'Ubicación', value: 'Ciudad de México, México' },
];

export default function Contact() {
  return (
    <section id="contacto" className="py-32 bg-rich-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="luxury-card p-12 lg:p-20 grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-wood font-medium tracking-[0.3em] uppercase text-xs block mb-4">Contáctanos</span>
            <h2 className="text-5xl font-light mb-8">Comienza tu <br /><span className="serif italic text-wood">Próxima Obra</span></h2>
            <p className="text-gray-400 mb-12 italic font-light leading-relaxed max-w-md">
              Estamos listos para hacer realidad tu visión. Completa el formulario y un asesor experto se pondrá en contacto contigo a la brevedad.
            </p>

            <div className="space-y-8 mb-12">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-center gap-6 group">
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-wood group-hover:bg-wood group-hover:text-white transition-all">
                    {info.icon}
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">{info.label}</span>
                    {info.href ? (
                      <a href={info.href} className="text-white hover:text-wood transition-colors">{info.value}</a>
                    ) : (
                      <span className="text-white">{info.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-wood hover:border-wood transition-all"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-wood hover:border-wood transition-all"><Instagram size={18} /></a>
              <a href="https://wa.me/1234567890" className="px-6 h-10 rounded-full bg-[#25D366] text-white flex items-center gap-3 font-bold text-xs uppercase tracking-widest hover:scale-105 transition-all"><MessageCircle size={18} /> WhatsApp</a>
            </div>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group">
                <label className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-3">Nombre Completo</label>
                <input 
                  type="text" 
                  className="w-full bg-rich-black/50 border border-white/10 py-4 px-6 focus:outline-none focus:border-wood text-white transition-colors"
                  placeholder="Tu nombre aquí..."
                />
              </div>
              <div className="group">
                <label className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-3">Correo Electrónico</label>
                <input 
                  type="email" 
                  className="w-full bg-rich-black/50 border border-white/10 py-4 px-6 focus:outline-none focus:border-wood text-white transition-colors"
                  placeholder="ejemplo@correo.com"
                />
              </div>
            </div>
            <div className="group">
              <label className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-3">Tipo de Proyecto</label>
              <select className="w-full bg-rich-black/50 border border-white/10 py-4 px-6 focus:outline-none focus:border-wood text-white transition-colors appearance-none">
                <option className="bg-charcoal">Closet / Vestidor</option>
                <option className="bg-charcoal">Bar / Cava</option>
                <option className="bg-charcoal">Cocina Integral</option>
                <option className="bg-charcoal">Otro</option>
              </select>
            </div>
            <div className="group">
              <label className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-3">Tu Mensaje</label>
              <textarea 
                rows={5} 
                className="w-full bg-rich-black/50 border border-white/10 py-4 px-6 focus:outline-none focus:border-wood text-white transition-colors resize-none"
                placeholder="Cuéntanos sobre tu espacio e ideas..."
              ></textarea>
            </div>
            <button className="w-full py-5 bg-wood text-white font-bold uppercase tracking-[0.2em] text-sm hover:bg-wood-light transition-all shadow-xl">
              Enviar Solicitud
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
