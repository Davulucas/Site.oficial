import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-[1000] transition-all duration-300",
        isScrolled ? "bg-[#0f0f14]/80 backdrop-blur-xl border-b border-white/10 py-4" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto flex items-center justify-between px-4">
        <a 
          href="#" 
          onClick={(e) => scrollToSection(e, '#top')}
          className="text-2xl font-black tracking-tighter text-white uppercase italic"
        >
          Almeida <span className="text-white/50">&</span> Moraes
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#sobre"
            onClick={(e) => scrollToSection(e, "#sobre")}
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Sobre
          </a>
          <a
            href="#servicos"
            onClick={(e) => scrollToSection(e, "#servicos")}
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Serviços
          </a>
          <a
            href="#contato"
            onClick={(e) => scrollToSection(e, "#contato")}
            className="text-sm font-bold bg-white text-[#2575fc] px-6 py-2 rounded-full hover:bg-white/90 transition-all hover:scale-105 active:scale-95 duration-300"
          >
            Falar Conosco
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#0f0f14] border-b border-white/10 p-6 flex flex-col gap-4 md:hidden animate-in slide-in-from-top-2">
          <a
            href="#sobre"
            onClick={(e) => scrollToSection(e, "#sobre")}
            className="text-lg font-medium text-slate-300"
          >
            Sobre
          </a>
          <a
            href="#servicos"
            onClick={(e) => scrollToSection(e, "#servicos")}
            className="text-lg font-medium text-slate-300"
          >
            Serviços
          </a>
          <a
            href="#contato"
            onClick={(e) => scrollToSection(e, "#contato")}
            className="text-lg font-bold text-center bg-white text-[#2575fc] py-3 rounded-full"
          >
            Falar Conosco
          </a>
        </div>
      )}
    </nav>
  );
}
