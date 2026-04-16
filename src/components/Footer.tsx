export default function Footer() {
  return (
    <footer className="py-6 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-[12px] text-[#a0a0a0]">
          © 2024 Oakveramx. Todos los derechos reservados.
        </div>
        
        <div className="flex gap-6 text-[12px] text-[#a0a0a0]">
          <span>+52 (123) 456 7890</span>
          <span>contacto@oakveramx.mx</span>
          <span>CDMX, México</span>
        </div>
      </div>
    </footer>
  );
}
