import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#0f172a] text-white p-4 text-center">
      <div className="relative mb-12 animate-bounce duration-[3000ms]">
        <div className="w-24 h-16 bg-[#6366f1] rounded-2xl relative shadow-[0_0_30px_rgba(99,102,241,0.5)]">
          <div className="absolute top-5 left-5 w-5 h-5 bg-white rounded-full animate-[pulse_4s_infinite]"></div>
          <div className="absolute top-5 right-5 w-5 h-5 bg-white rounded-full animate-[pulse_4s_infinite]"></div>
        </div>
      </div>

      <h1 className="text-7xl font-black bg-gradient-to-br from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent mb-4">
        404
      </h1>
      <p className="text-slate-400 text-lg mb-8 max-w-xs">
        Essa página não existe ou foi movida.
      </p>

      <Button asChild className="rounded-full px-8 bg-white text-slate-900 hover:bg-white/90 font-bold">
        <Link href="/">Voltar para o site</Link>
      </Button>
    </div>
  );
}
