import { Navigation } from "@/components/Navigation";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { 
  Monitor, 
  Target, 
  Palette, 
  Wrench,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const scrollToContact = () => {
    const el = document.getElementById("contato");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToAbout = () => {
    const el = document.getElementById("sobre");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0f0f14] font-sans selection:bg-[#6a11cb] selection:text-white text-white" id="top">
      <Navigation />

      {/* Hero Section */}
      <header className="relative bg-gradient-to-br from-[#6a11cb] to-[#2575fc] text-white pt-48 pb-32 md:pt-64 md:pb-48 text-center px-4 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-white/10 blur-[120px] rounded-full animate-pulse"></div>
        </div>
        
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in zoom-in duration-1000 slide-in-from-bottom-8">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.1] drop-shadow-2xl">
              Sites Profissionais <br /> que <span className="text-white/80">Vendem</span>
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-white/90 max-w-3xl mx-auto leading-relaxed font-medium">
              Criação de sites modernos, rápidos e estrategicamente pensados para o seu negócio
            </p>
            
            <div className="pt-10">
              <Button 
                size="lg" 
                onClick={scrollToContact}
                className="text-lg h-16 px-16 bg-white text-[#2575fc] hover:bg-white/95 rounded-full transition-all duration-500 hover:scale-105 active:scale-95 font-bold shadow-2xl shadow-blue-900/40"
              >
                Solicitar Orçamento
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="sobre" className="py-32 md:py-48 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-6">
          <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight">Quem Somos</h2>
          <p className="text-slate-400 text-xl font-medium">Excelência, design e resultados de alto impacto</p>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#6a11cb] to-[#2575fc] mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <p className="text-2xl text-slate-300 leading-relaxed font-light">
            Somos uma agência digital especializada em transformar marcas através de experiências digitais de alto nível. Criamos sites de alta performance, rápidos e com design exclusivo para empresas que não aceitam o comum.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-24 md:py-32 px-4 bg-[#16161d]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Nossos Serviços</h2>
            <p className="text-slate-400 text-lg">Soluções completas para seu negócio</p>
            <div className="w-20 h-1 bg-gradient-to-r from-[#6a11cb] to-[#2575fc] mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Creation */}
            <div className="group bg-[#0f0f14] rounded-2xl p-8 border border-white/5 hover:border-white/10 transition-all duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-br from-[#6a11cb] to-[#2575fc] rounded-xl flex items-center justify-center mb-6">
                <Monitor className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Criação de Sites</h3>
              <p className="text-slate-400 leading-relaxed">
                Sites modernos, responsivos e profissionais para qualquer negócio.
              </p>
            </div>

            {/* Landing Pages */}
            <div className="group bg-[#0f0f14] rounded-2xl p-8 border border-white/5 hover:border-white/10 transition-all duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-br from-[#6a11cb] to-[#2575fc] rounded-xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Landing Pages</h3>
              <p className="text-slate-400 leading-relaxed">
                Páginas focadas em conversão, vendas e captação de clientes.
              </p>
            </div>

            {/* Design */}
            <div className="group bg-[#0f0f14] rounded-2xl p-8 border border-white/5 hover:border-white/10 transition-all duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-br from-[#6a11cb] to-[#2575fc] rounded-xl flex items-center justify-center mb-6">
                <Palette className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Design Profissional</h3>
              <p className="text-slate-400 leading-relaxed">
                Visual limpo, elegante e pensado para gerar confiança.
              </p>
            </div>

            {/* Support */}
            <div className="group bg-[#0f0f14] rounded-2xl p-8 border border-white/5 hover:border-white/10 transition-all duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-br from-[#6a11cb] to-[#2575fc] rounded-xl flex items-center justify-center mb-6">
                <Wrench className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Suporte e Manutenção</h3>
              <p className="text-slate-400 leading-relaxed">
                Acompanhamento e ajustes sempre que precisar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-24 md:py-32 px-4 max-w-7xl mx-auto">
        <div className="max-w-4xl mx-auto space-y-16 relative z-10">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Contato</h2>
            <p className="text-slate-400 text-lg">Solicite seu site agora mesmo</p>
            <div className="w-20 h-1 bg-gradient-to-r from-[#6a11cb] to-[#2575fc] mx-auto rounded-full"></div>
          </div>

          <div className="max-w-2xl mx-auto bg-[#16161d] rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl">
            <ContactForm />
            
            <div className="mt-12 text-center space-y-6">
              <p className="text-slate-400">Ou fale direto:</p>
              <div className="flex flex-wrap justify-center gap-6">
                <a 
                  href="https://wa.me/5599985260751" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#6a11cb] font-bold hover:underline"
                >
                  WhatsApp
                </a>
                <a 
                  href="https://www.instagram.com/almeidaemoraes.tech?igsh=MXE2bDRrNjZsZGNiNA==" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#6a11cb] font-bold hover:underline"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/5599985260751" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#25d366] text-white rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(37,211,102,0.6)] hover:scale-110 transition-transform duration-300 z-[9999]"
      >
        <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}
