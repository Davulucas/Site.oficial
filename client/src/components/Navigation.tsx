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
        "fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 border-b border-transparent",
        isScrolled ? "bg-black/60 backdrop-blur-xl border-white/10 py-4 px-[8%]" : "bg-transparent py-8 px-[8%]"
      )}
    >
      <div className="container mx-auto flex items-center justify-between px-0">
        <a 
          href="#" 
          onClick={(e) => scrollToSection(e, '#top')}
          className="text-2xl font-black tracking-tight text-white"
        >
          A&M DIGITAL
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <a
            href="#services"
            onClick={(e) => scrollToSection(e, "#services")}
            className="text-sm font-semibold text-slate-400 hover:text-white transition-colors"
          >
            Serviços
          </a>
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "#contact")}
            className="text-sm font-semibold text-slate-400 hover:text-white transition-colors"
          >
            Contato
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#0a0a0a] border-b border-white/10 p-8 flex flex-col gap-6 md:hidden animate-in slide-in-from-top-4">
          <a
            href="#services"
            onClick={(e) => scrollToSection(e, "#services")}
            className="text-lg font-semibold text-slate-400"
          >
            Serviços
          </a>
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "#contact")}
            className="text-lg font-semibold text-slate-400"
          >
            Contato
          </a>
        </div>
      )}
    </nav>
  );
}
