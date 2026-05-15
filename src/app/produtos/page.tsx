"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ShoppingCart, Zap, Box } from "lucide-react";
import { PURCHASE_URL } from "@/components/Header";

export default function ProdutosPage() {
  return (
    <div className="w-full flex flex-col bg-[#0B0B0B] min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative w-full pt-20 pb-16 px-6 md:px-12 overflow-hidden">
        {/* Glow de fundo */}
        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-0 left-1/4 w-[300px] h-[300px] bg-[#B026FF]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col pt-10 items-center text-center">
          
          <span className="font-geist text-primary text-xs md:text-sm font-bold tracking-widest uppercase mb-4 flex items-center justify-center gap-2">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_8px_rgba(182,255,0,0.8)]" />
            ARSENAL DISPONÍVEL
          </span>
          <h1 className="font-anton text-6xl md:text-8xl lg:text-[9rem] leading-[0.85] uppercase drop-shadow-2xl mb-8">
            <span className="text-white block">NOSSOS</span>
            <span className="text-primary block drop-shadow-[0_0_15px_rgba(182,255,0,0.4)]">PRODUTOS</span>
          </h1>
          <p className="font-geist text-base md:text-lg text-white/70 leading-relaxed font-light max-w-2xl mx-auto">
            Energia pura. Zero Taurina e Zero Cafeína. Escolha sua armadura para a noite.
          </p>
        </div>
      </section>

      {/* 2. PRODUTOS SECTION */}
      <section className="w-full py-16 px-6 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex justify-between items-end border-b border-white/10 pb-4 mb-12">
            <h2 className="font-anton text-3xl md:text-4xl uppercase text-white flex items-center gap-3">
              <Box className="w-6 h-6 text-primary" />
              CATÁLOGO TÁTICO
            </h2>
            <span className="font-geist text-[10px] md:text-xs text-white/50 uppercase tracking-widest font-mono">
              [ INVENTORY-SYSTEM ]
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            
            {/* Product 1 */}
            <div className="group relative bg-[#131313]/50 backdrop-blur-sm border border-white/10 p-8 flex flex-col hover:border-primary/50 transition-all duration-300">
              {/* Efeito Glow Topo */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="w-full aspect-[4/5] bg-[#050505] mb-8 relative border border-white/5 overflow-hidden flex items-center justify-center group-hover:border-primary/20 transition-colors">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(182,255,0,0.1),transparent_70%)]" />
                <Image 
                  src="/bottle.png"
                  alt="Lata Cyber-Lime"
                  fill
                  className="object-contain p-8 z-10 group-hover:scale-110 transition-transform duration-700 drop-shadow-[0_0_15px_rgba(182,255,0,0.1)]"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-primary text-[#0B0B0B] font-anton text-xs px-2 py-1 tracking-widest uppercase">ORIGINAL</span>
                </div>
              </div>

              <div className="relative z-10 mt-auto flex flex-col flex-1">
                <h3 className="text-3xl font-anton text-white uppercase group-hover:text-primary transition-colors mb-2 tracking-wide">Goró Original</h3>
                <p className="text-white/50 font-geist text-sm mb-6 leading-relaxed flex-1">
                  O sabor cítrico intenso que deu origem ao movimento. Equilíbrio perfeito para noites longas.
                </p>
                
                <a 
                  href={PURCHASE_URL}
                  className="w-full flex items-center justify-center gap-2 font-anton text-lg py-4 border border-primary text-primary hover:bg-primary hover:text-[#0B0B0B] hover:shadow-[0_0_15px_rgba(182,255,0,0.3)] transition-all duration-300 uppercase tracking-widest"
                >
                  <ShoppingCart className="w-5 h-5" />
                  COMPRAR AGORA
                </a>
              </div>
            </div>

            {/* Product 2 */}
            <div className="group relative bg-[#131313]/50 backdrop-blur-sm border border-white/10 p-8 flex flex-col hover:border-[#B026FF]/50 transition-all duration-300">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#B026FF]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="w-full aspect-[4/5] bg-[#050505] mb-8 relative border border-white/5 overflow-hidden flex items-center justify-center group-hover:border-[#B026FF]/20 transition-colors">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(176,38,255,0.1),transparent_70%)]" />
                <Image 
                  src="/bottle.png"
                  alt="Lata Eletric-Purple"
                  fill
                  className="object-contain p-8 z-10 group-hover:scale-110 transition-transform duration-700 drop-shadow-[0_0_15px_rgba(176,38,255,0.1)] hue-rotate-[220deg] brightness-150 saturate-200"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-[#B026FF] text-white font-anton text-xs px-2 py-1 tracking-widest uppercase">UVA NEON</span>
                </div>
              </div>

              <div className="relative z-10 mt-auto flex flex-col flex-1">
                <h3 className="text-3xl font-anton text-white uppercase group-hover:text-[#B026FF] transition-colors mb-2 tracking-wide">Goró Uva Neon</h3>
                <p className="text-white/50 font-geist text-sm mb-6 leading-relaxed flex-1">
                  Uma explosão de sabor noturno, doce e marcante. A escolha para quem vive o lado dark da festa.
                </p>
                
                <a 
                  href={PURCHASE_URL}
                  className="w-full flex items-center justify-center gap-2 font-anton text-lg py-4 border border-[#B026FF] text-[#B026FF] hover:bg-[#B026FF] hover:text-white hover:shadow-[0_0_15px_rgba(176,38,255,0.3)] transition-all duration-300 uppercase tracking-widest"
                >
                  <ShoppingCart className="w-5 h-5" />
                  COMPRAR AGORA
                </a>
              </div>
            </div>

            {/* Product 3 */}
            <div className="group relative bg-[#131313]/50 backdrop-blur-sm border border-white/10 p-8 flex flex-col hover:border-white/50 transition-all duration-300">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="w-full aspect-[4/5] bg-[#050505] mb-8 relative border border-white/5 overflow-hidden flex items-center justify-center group-hover:border-white/20 transition-colors">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_70%)]" />
                <Image 
                  src="/bottle.png"
                  alt="Pack Cyber-Lux"
                  fill
                  className="object-contain p-8 z-10 group-hover:scale-110 transition-transform duration-700 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] grayscale brightness-125"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-white text-black font-anton text-xs px-2 py-1 tracking-widest uppercase">COMBO ELITE</span>
                </div>
              </div>

              <div className="relative z-10 mt-auto flex flex-col flex-1">
                <h3 className="text-3xl font-anton text-white uppercase group-hover:text-white transition-colors mb-2 tracking-wide">Pack Cyber-Lux</h3>
                <p className="text-white/50 font-geist text-sm mb-6 leading-relaxed flex-1">
                  Caixa com 12 unidades sortidas para garantir a festa de todo o seu esquadrão. Preparado para a batalha.
                </p>
                
                <a 
                  href={PURCHASE_URL}
                  className="w-full flex items-center justify-center gap-2 font-anton text-lg py-4 border border-white text-white hover:bg-white hover:text-black hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all duration-300 uppercase tracking-widest"
                >
                  <Zap className="w-5 h-5" />
                  COMPRAR PACK
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
