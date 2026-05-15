"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export const PURCHASE_URL = "/suporte#abrir-chamado";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-[#090909]/95 backdrop-blur-md border-b border-[#b6ff00]/10 fixed top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-anton text-2xl leading-[0.9] text-primary uppercase tracking-wide flex flex-col hover:drop-shadow-[0_0_8px_rgba(182,255,0,0.5)] transition-all">
          <span>Goró da</span>
          <span>Mansão</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="font-geist text-[10px] md:text-xs text-white/80 hover:text-primary uppercase tracking-widest font-semibold transition-colors hover:drop-shadow-[0_0_5px_rgba(182,255,0,0.5)]">
            Goró da Mansão
          </Link>
          <div className="h-3 w-[1px] bg-white/20"></div>
          <Link href="/missao" className="font-geist text-[10px] md:text-xs text-white/80 hover:text-primary uppercase tracking-widest font-semibold transition-colors hover:drop-shadow-[0_0_5px_rgba(182,255,0,0.5)]">
            Nossa Missão
          </Link>
          <div className="h-3 w-[1px] bg-white/20"></div>
          <Link href="/mansao" className="font-geist text-[10px] md:text-xs text-white/80 hover:text-primary uppercase tracking-widest font-semibold transition-colors hover:drop-shadow-[0_0_5px_rgba(182,255,0,0.5)]">
            Mansão Maromba
          </Link>
          <div className="h-3 w-[1px] bg-white/20"></div>
          <Link href="/suporte" className="font-geist text-[10px] md:text-xs text-white/80 hover:text-primary uppercase tracking-widest font-semibold transition-colors hover:drop-shadow-[0_0_5px_rgba(182,255,0,0.5)]">
            Suporte / FAQ
          </Link>
        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <a href={PURCHASE_URL} className="inline-block bg-primary text-[#0B0B0B] font-anton px-6 py-3 uppercase tracking-widest text-lg hover:bg-[#c9ff33] hover:shadow-[0_0_20px_rgba(182,255,0,0.4)] transition-all">
            Compre Agora!
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-[#0B0B0B] border-b border-[#b6ff00]/10 flex flex-col p-6 space-y-6">
          <Link href="/" onClick={() => setIsOpen(false)} className="font-geist text-sm text-white/80 hover:text-primary uppercase tracking-widest font-semibold">Goró da Mansão</Link>
          <Link href="/missao" onClick={() => setIsOpen(false)} className="font-geist text-sm text-white/80 hover:text-primary uppercase tracking-widest font-semibold">Nossa Missão</Link>
          <Link href="/mansao" onClick={() => setIsOpen(false)} className="font-geist text-sm text-white/80 hover:text-primary uppercase tracking-widest font-semibold">Mansão Maromba</Link>
          <Link href="/suporte" onClick={() => setIsOpen(false)} className="font-geist text-sm text-white/80 hover:text-primary uppercase tracking-widest font-semibold">Suporte / FAQ</Link>
          <a href={PURCHASE_URL} onClick={() => setIsOpen(false)} className="bg-primary text-[#0B0B0B] font-anton px-6 py-4 uppercase tracking-widest text-center text-lg">
            Compre Agora!
          </a>
        </div>
      )}
    </header>
  );
}
