import { Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-12 bg-[#0b0b10] border-t border-white/5 text-center">
      <div className="container mx-auto px-4 space-y-6">
        <div className="flex justify-center gap-6">
          <a 
            href="https://www.instagram.com/almeidaemoraes.tech?igsh=MXE2bDRrNjZsZGNiNA==" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-white transition-colors"
          >
            <Instagram size={20} />
          </a>
        </div>
        <p className="text-slate-500 text-sm font-medium tracking-wide">
          © 2026 • Agência Digital Almeida & Moraes • Todos os direitos reservados
        </p>
      </div>
    </footer>
  );
}
