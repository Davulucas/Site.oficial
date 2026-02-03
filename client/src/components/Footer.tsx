import { Instagram, Send, MapPin, Phone } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="pt-24 pb-12 bg-[#0b0b10] border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-black tracking-tighter uppercase italic">
              Almeida <span className="text-white/50">&</span> Moraes
            </h3>
            <p className="text-slate-400 leading-relaxed font-medium">
              Desenvolvemos sites profissionais sob medida para empresas que buscam se destacar e vender mais no digital.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/almeidaemoraes.tech?igsh=MXE2bDRrNjZsZGNiNA==" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#16161d] rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#6a11cb]/20 transition-all"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://wa.me/5555998457347" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#16161d] rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#6a11cb]/20 transition-all"
              >
                <Phone size={20} />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold">Links Rápidos</h4>
            <ul className="space-y-4">
              <li>
                <button onClick={scrollToTop} className="text-slate-400 hover:text-[#6a11cb] transition-colors">Home</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('sobre')} className="text-slate-400 hover:text-[#6a11cb] transition-colors">Quem Somos</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('servicos')} className="text-slate-400 hover:text-[#6a11cb] transition-colors">Serviços</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contato')} className="text-slate-400 hover:text-[#6a11cb] transition-colors">Contato</button>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold">Serviços</h4>
            <ul className="space-y-4">
              <li className="text-slate-400">Criação de Sites</li>
              <li className="text-slate-400">Landing Pages</li>
              <li className="text-slate-400">Design UI/UX</li>
              <li className="text-slate-400">Manutenção</li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-slate-400">
                <Send size={18} className="text-[#6a11cb]" />
                almeidaemoraestech@gmail.com
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Phone size={18} className="text-[#6a11cb]" />
                (55) 99845-7347
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <MapPin size={18} className="text-[#6a11cb]" />
                Atendimento Nacional
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm font-medium tracking-wide">
            © 2026 • Almeida & Moraes • Todos os direitos reservados
          </p>
          <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">
            Desenvolvido por Almeida & Moraes
          </p>
        </div>
      </div>
    </footer>
  );
}
