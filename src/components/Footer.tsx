import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full bg-[#0B0B0B] border-t border-[#b6ff00]/10 py-12 px-6 md:px-12 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Left Side: Brand & Copyright */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2">
          <Link href="/" className="font-anton text-3xl md:text-4xl text-white uppercase tracking-wide hover:text-primary transition-colors">
            Goró da Mansão
          </Link>
          <p className="font-geist text-[10px] md:text-xs text-primary/80 uppercase tracking-widest font-semibold mt-1">
            © 2026 GORÓ DA MANSÃO | LAB-TESTED PERFORMANCE. QUEBRADA DE ELITE.
          </p>
        </div>

        {/* Right Side: Navigation Links */}
        <nav className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
          <Link
            href="/missao"
            className="font-geist text-xs md:text-sm text-white/70 uppercase tracking-widest font-semibold hover:text-primary hover:drop-shadow-[0_0_8px_rgba(182,255,0,0.5)] transition-all"
          >
            Nossa Missão
          </Link>
          <Link
            href="/mansao"
            className="font-geist text-xs md:text-sm text-white/70 uppercase tracking-widest font-semibold hover:text-primary hover:drop-shadow-[0_0_8px_rgba(182,255,0,0.5)] transition-all"
          >
            Mansão Maromba
          </Link>
          <Link
            href="/suporte"
            className="font-geist text-xs md:text-sm text-white/70 uppercase tracking-widest font-semibold hover:text-primary hover:drop-shadow-[0_0_8px_rgba(182,255,0,0.5)] transition-all"
          >
            Suporte / FAQ
          </Link>
        </nav>
      </div>
    </footer>
  );
}
