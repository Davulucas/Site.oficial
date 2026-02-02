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
              Sites que transformam <br /> visitantes em <span className="text-white/80">clientes</span>
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-white/90 max-w-3xl mx-auto leading-relaxed font-medium">
              Design premium, rápido e estrategicamente pensado para gerar vendas reais
            </p>
            
            <div className="pt-10 flex flex-wrap justify-center gap-6">
              <Button 
                size="lg" 
                onClick={scrollToContact}
                className="text-lg h-16 px-16 bg-white text-[#2575fc] hover:bg-white/95 rounded-full transition-all duration-500 hover:scale-105 active:scale-95 font-bold shadow-2xl shadow-blue-900/40 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
              >
                Solicitar Orçamento
              </Button>
              <Button 
                variant="outline"
                size="lg" 
                onClick={() => document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-lg h-16 px-16 bg-transparent border-2 border-white/30 text-white hover:bg-white/10 rounded-full transition-all duration-500 hover:scale-105 active:scale-95 font-bold backdrop-blur-sm"
              >
                Ver Serviços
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

      {/* Why Choose Us Section */}
      <section className="py-24 md:py-32 px-4 bg-[#0f0f14] overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">Por que escolher a gente?</h2>
              <p className="text-slate-400 text-xl font-medium">Hoje você diz o que faz. Agora falta dizer por que VOCÊ.</p>
              <div className="w-20 h-1.5 bg-gradient-to-r from-[#6a11cb] to-[#2575fc] rounded-full"></div>
            </div>
            
            <div className="space-y-8 pt-4">
              {[
                { icon: <ArrowRight className="text-[#6a11cb]" />, title: "Entrega rápida", desc: "Seu projeto no ar com agilidade e qualidade máxima." },
                { icon: <Target className="text-[#6a11cb]" />, title: "Foco em conversão", desc: "Sites pensados para guiar o cliente até a compra." },
                { icon: <Monitor className="text-[#6a11cb]" />, title: "Suporte contínuo", desc: "Estamos com você antes, durante e depois do lançamento." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group hover-elevate p-4 rounded-2xl transition-all duration-300">
                  <div className="shrink-0 w-12 h-12 bg-[#16161d] rounded-xl flex items-center justify-center border border-white/5 group-hover:border-[#6a11cb]/30 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                    <p className="text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#6a11cb]/20 to-[#2575fc]/20 blur-[100px] rounded-full"></div>
            <div className="relative grid grid-cols-1 gap-6">
              {[
                { name: "Carlos Mendes", role: "Empresário", text: "Atendimento rápido e site impecável. Superou todas as expectativas." },
                { name: "Juliana Silva", role: "Arquiteta", text: "Minha landing page começou a gerar contatos no primeiro dia." }
              ].map((testimonial, i) => (
                <div key={i} className="bg-[#16161d] p-8 rounded-3xl border border-white/5 hover:border-[#6a11cb]/30 transition-all duration-500 hover:-translate-y-2 shadow-2xl">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => <span key={i} className="text-yellow-500">⭐</span>)}
                  </div>
                  <p className="text-lg text-slate-300 mb-6 italic">“{testimonial.text}”</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#6a11cb] to-[#2575fc] rounded-full flex items-center justify-center font-bold">
                      {testimonial.name[0]}
                    </div>
                    <div>
                      <p className="font-bold">{testimonial.name}</p>
                      <p className="text-sm text-slate-500">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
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
