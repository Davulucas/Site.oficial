import { Navigation } from "@/components/Navigation";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { 
  CheckCircle2, 
  MonitorSmartphone, 
  Building2, 
  UserCircle2, 
  Rocket, 
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa] font-sans selection:bg-[#1e3a8a] selection:text-white" id="top">
      <Navigation />

      {/* Hero Section */}
      <header className="relative bg-[#0b1c2d] text-white pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 z-0 opacity-10">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
          </svg>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in duration-700 slide-in-from-bottom-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight md:leading-tight">
              Sites profissionais que transformam <span className="text-blue-400">presença digital</span> em resultados reais
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Na Almeida & Moraes, desenvolvemos websites estratégicos para pessoas e empresas que querem crescer, vender mais e se posicionar com autoridade no digital.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button 
                size="lg" 
                onClick={scrollToContact}
                className="w-full sm:w-auto text-lg h-14 px-8 bg-[#1e3a8a] hover:bg-[#162d6b] text-white rounded-xl shadow-lg shadow-blue-900/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                Solicitar Orçamento
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={scrollToContact} 
                className="w-full sm:w-auto text-lg h-14 px-8 border-2 border-white/20 bg-transparent text-white hover:bg-white hover:text-[#0b1c2d] rounded-xl hover:shadow-lg hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm"
              >
                Falar com um Especialista
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="sobre" className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0b1c2d]">Sobre a Almeida & Moraes</h2>
            <div className="w-20 h-1.5 bg-[#1e3a8a] mx-auto rounded-full"></div>
            <p className="text-lg text-gray-600 leading-relaxed">
              A Almeida & Moraes é especializada na criação de sites profissionais, unindo design moderno, tecnologia e estratégia para entregar soluções digitais de alto impacto.
              Trabalhamos com pessoas, marcas e empresas de todos os portes, desenvolvendo projetos que vão além da estética — criamos presença digital sólida, transmitimos credibilidade e geramos oportunidades reais de negócio.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solucoes" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0b1c2d] mb-4">Nossas Soluções</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Desenvolvemos a solução ideal para o seu momento de negócio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div className="group bg-gray-50 rounded-2xl p-8 hover:bg-white border border-gray-100 hover:border-[#1e3a8a]/20 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-blue-100 text-[#1e3a8a] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <MonitorSmartphone className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#0b1c2d] mb-3 group-hover:text-[#1e3a8a] transition-colors">Criação de Sites Profissionais</h3>
              <p className="text-gray-600 leading-relaxed">
                Sites modernos, responsivos e personalizados para destacar sua marca e atrair clientes.
              </p>
            </div>

            {/* Card 2 */}
            <div className="group bg-gray-50 rounded-2xl p-8 hover:bg-white border border-gray-100 hover:border-[#1e3a8a]/20 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-blue-100 text-[#1e3a8a] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Building2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#0b1c2d] mb-3 group-hover:text-[#1e3a8a] transition-colors">Sites para Empresas</h3>
              <p className="text-gray-600 leading-relaxed">
                Plataformas institucionais com foco em autoridade, posicionamento de mercado e geração de oportunidades.
              </p>
            </div>

            {/* Card 3 */}
            <div className="group bg-gray-50 rounded-2xl p-8 hover:bg-white border border-gray-100 hover:border-[#1e3a8a]/20 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-blue-100 text-[#1e3a8a] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <UserCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#0b1c2d] mb-3 group-hover:text-[#1e3a8a] transition-colors">Sites Pessoais e Portfólios</h3>
              <p className="text-gray-600 leading-relaxed">
                Ideal para profissionais que desejam fortalecer sua imagem e presença online.
              </p>
            </div>

            {/* Card 4 */}
            <div className="group bg-gray-50 rounded-2xl p-8 hover:bg-white border border-gray-100 hover:border-[#1e3a8a]/20 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-blue-100 text-[#1e3a8a] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Rocket className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#0b1c2d] mb-3 group-hover:text-[#1e3a8a] transition-colors">Landing Pages Estratégicas</h3>
              <p className="text-gray-600 leading-relaxed">
                Páginas focadas em conversão para campanhas, lançamentos e captação de clientes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Differentials Section */}
      <section id="diferenciais" className="py-20 md:py-32 bg-[#0b1c2d] text-white relative overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-900/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Por que escolher a Almeida & Moraes?</h2>
            <div className="w-20 h-1.5 bg-blue-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              "Atendimento personalizado do início ao fim",
              "Projetos sob medida para cada cliente",
              "Design profissional e alinhado ao mercado",
              "Sites rápidos, seguros e adaptados para celular",
              "Foco em resultado, não apenas em aparência",
              "Suporte técnico dedicado pós-entrega"
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-4 bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:bg-white/10 transition-colors duration-300">
                <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0" />
                <span className="text-lg font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Authority Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center bg-blue-50 rounded-3xl p-10 md:p-16 border border-blue-100 shadow-sm">
            <h2 className="text-2xl md:text-3xl font-bold text-[#0b1c2d] mb-6">
              Transformando ideias em presença digital de alto nível
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Cada site desenvolvido pela Almeida & Moraes é pensado como um ativo estratégico. Não criamos apenas páginas na internet — construímos estruturas digitais que fortalecem marcas, geram confiança e abrem portas para novas oportunidades.
            </p>
            <Button 
              onClick={scrollToContact} 
              className="group text-[#1e3a8a] font-semibold hover:bg-transparent p-0 h-auto text-lg"
              variant="ghost"
            >
              Vamos começar seu projeto 
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-[#1e3a8a] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-white space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                Pronto para ter um site profissional de verdade?
              </h2>
              <p className="text-xl text-blue-100 leading-relaxed">
                Fale com a equipe da Almeida & Moraes e descubra como podemos criar um site estratégico para o seu negócio.
              </p>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-4 text-blue-100">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <span className="text-lg">Orçamento sem compromisso</span>
                </div>
                <div className="flex items-center gap-4 text-blue-100">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <span className="text-lg">Resposta em até 24 horas</span>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="w-full max-w-md mx-auto lg:ml-auto">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
