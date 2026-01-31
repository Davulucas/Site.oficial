import { Navigation } from "@/components/Navigation";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { 
  LayerGroup, 
  Code, 
  Rocket, 
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToServices = () => {
    const el = document.getElementById("services");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] font-sans selection:bg-[#6366f1] selection:text-white text-white" id="top">
      <Navigation />

      {/* Hero Section */}
      <header className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#6366f1]/20 rounded-full blur-[120px]"></div>
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#a855f7]/10 rounded-full blur-[100px]"></div>
        </div>
        
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in duration-700 slide-in-from-bottom-4">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[1.1] md:leading-[1.1]">
              A Revolução <br />
              <span className="bg-gradient-to-r from-[#6366f1] via-[#ec4899] to-[#a855f7] bg-clip-text text-fill-transparent text-transparent">Digital</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Criamos experiências digitais premium que posicionam sua marca no topo.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button 
                size="lg" 
                onClick={scrollToContact}
                className="w-full sm:w-auto text-lg h-14 px-10 bg-white hover:bg-white/90 text-black rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
              >
                Começar Projeto
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={scrollToServices} 
                className="w-full sm:w-auto text-lg h-14 px-10 border-white/10 bg-white/5 text-white hover:bg-white/10 rounded-full transition-all duration-300 backdrop-blur-sm"
              >
                Ver Serviços
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Services Section */}
      <section id="services" className="py-24 md:py-32 px-[10%]">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">O que fazemos</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#6366f1] to-[#a855f7] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* UI/UX */}
          <div className="group bg-white/5 backdrop-blur-md rounded-3xl p-10 border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-[#6366f1] to-[#a855f7] rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-indigo-500/20">
              <span className="text-white"><Rocket className="w-8 h-8" /></span>
            </div>
            <h3 className="text-2xl font-bold mb-4">UI / UX Design</h3>
            <p className="text-slate-400 leading-relaxed text-lg">
              Interfaces modernas focadas em conversão.
            </p>
          </div>

          {/* Web Dev */}
          <div className="group bg-white/5 backdrop-blur-md rounded-3xl p-10 border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-[#6366f1] to-[#a855f7] rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-indigo-500/20">
              <Code className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Desenvolvimento Web</h3>
            <p className="text-slate-400 leading-relaxed text-lg">
              Sites rápidos, profissionais e escaláveis.
            </p>
          </div>

          {/* Marketing */}
          <div className="group bg-white/5 backdrop-blur-md rounded-3xl p-10 border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-[#6366f1] to-[#a855f7] rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-indigo-500/20">
              <Rocket className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Marketing & SEO</h3>
            <p className="text-slate-400 leading-relaxed text-lg">
              Tráfego qualificado e crescimento contínuo.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32 px-[10%] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-indigo-500/5 blur-[150px] pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto space-y-16 relative z-10">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Vamos Conversar</h2>
            <p className="text-slate-400 text-lg">Conte-nos sobre seu próximo grande projeto.</p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-[40px] p-8 md:p-12 border border-white/10 shadow-2xl">
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />

      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/559984573479" 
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
