"use client";

import Link from "next/link";
import Image from "next/image";
import { FlaskConical, Zap, Infinity as InfinityIcon } from "lucide-react";
import { PURCHASE_URL } from "@/components/Header";

// Data arrays for easy maintenance
const dataCoreFeatures = [
  {
    title: "FÓRMULA ZERO",
    description:
      "Desenvolvido para desempenho máximo sem a queda de energia. Zero estimulantes sintéticos, hidratação celular pura.",
    icon: FlaskConical,
  },
  {
    title: "NANO-INFUSÃO",
    description:
      "Eletrólitos em microdoses para integração biológica imediata. Entre em estado de fluxo instantaneamente.",
    icon: Zap,
  },
  {
    title: "INFINITA",
    description:
      "Matriz de liberação de energia sustentada. Mantenha o estilo de vida de alta frequência durante a noite toda.",
    icon: InfinityIcon,
  },
];

const archiveItems = [
  {
    id: 1,
    username: "@TOGURO",
    metric: "1.2M",
    image: "/2 - toguro-1.2M.png",
    link: "/mansao",
  },
  {
    id: 2,
    username: "@MANSAO_HQ",
    metric: "850K",
    image: "/3 - toguro-mansão-hq.png",
    link: "/mansao",
  },
  {
    id: 3,
    username: "@ELITE_PERF",
    metric: "500K",
    image: "/4-elite-perf.png",
    link: "/mansao",
  },
  {
    id: 4,
    username: "@LAB_TESTED",
    metric: "2.1M",
    image: "/5-toguro-barriga.png",
    link: "/mansao",
  },
];

export default function Home() {


  return (
    <div className="w-full flex flex-col">
      {/* HERO SECTION */}
      <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center pt-12 pb-24 px-6 overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
          {/* Main Title */}
          <h1 className="font-anton text-5xl md:text-7xl lg:text-8xl leading-[1.05] uppercase drop-shadow-2xl">
            <span className="text-white block">O SABOR ENERGÉTICO.</span>
            <span className="text-primary block drop-shadow-[0_0_15px_rgba(182,255,0,0.5)]">O SHAPE DA FESTA.</span>
          </h1>

          {/* Status Tag */}
          <div className="inline-flex items-center gap-2 border border-primary/50 bg-black/40 backdrop-blur-sm px-4 py-1.5 mt-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="font-geist text-primary text-xs md:text-sm font-mono tracking-widest uppercase">
              [ SYS.STATUS: ONLINE ] 0% ESTIMULANTES // 100% SABOR
            </span>
          </div>

          <div className="relative w-full max-w-md aspect-square my-8">
            <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full animate-pulse-slow" />
            <Image
              src="/1 - toguro-mansao-bebiba1.png"
              alt="Goró da Mansão Produto"
              fill
              className="object-contain drop-shadow-[0_0_30px_rgba(182,255,0,0.15)] z-10 hover:scale-105 transition-transform duration-500"
              priority
            />
          </div>

          {/* CTA */}
          <Link
            href="/suporte"
            className="inline-block bg-primary text-[#0B0B0B] font-anton text-xl md:text-2xl px-10 py-4 uppercase tracking-widest hover:bg-[#c9ff33] hover:shadow-[0_0_25px_rgba(182,255,0,0.5)] hover:scale-105 transition-all duration-300"
          >
            Iniciar Protocolo
          </Link>
        </div>
      </section>

      {/* DATA CORE SECTION */}
      <section id="data-core" className="w-full bg-[#0B0B0B] py-24 px-6 md:px-12 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="mb-16 border-b border-white/10 pb-6">
            <h2 className="font-anton text-4xl md:text-5xl uppercase text-white flex items-center gap-4">
              <span className="text-primary tracking-tighter">///</span> DATA CORE
            </h2>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dataCoreFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="group relative bg-[#131313]/80 backdrop-blur-sm border border-white/5 p-8 flex flex-col justify-between min-h-[280px] hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(182,255,0,0.05)]"
                >
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-white/5 group-hover:bg-primary/50 transition-colors" />
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary/80 group-hover:bg-primary shadow-[0_0_10px_rgba(182,255,0,0.5)]" />
                  
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="font-anton text-2xl md:text-3xl text-white uppercase tracking-wide">
                      {feature.title}
                    </h3>
                    <Icon className="text-primary/60 group-hover:text-primary transition-colors w-6 h-6" />
                  </div>
                  
                  <p className="font-geist text-sm md:text-base text-white/60 leading-relaxed font-light">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ARCHIVE SECTION */}
      <section className="w-full bg-[#090909] py-24 px-6 md:px-12 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="font-anton text-4xl md:text-5xl uppercase text-white mb-2 drop-shadow-md">
                ARQUIVO
              </h2>
              <p className="font-geist text-xs md:text-sm text-white/50 uppercase tracking-widest font-mono">
                LIFE STYLE // MANSÃO MAROMBA <span className="text-primary">-&gt;</span> SABOR ENERGÉTICO
              </p>
            </div>
            
            <Link
              href="/mansao"
              className="inline-flex items-center justify-center border-2 border-white/20 text-white font-anton uppercase px-8 py-3 tracking-widest hover:border-primary hover:text-primary hover:shadow-[0_0_15px_rgba(182,255,0,0.2)] transition-all duration-300"
            >
              Ver Tudo
            </Link>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {archiveItems.map((item) => (
              <Link href={item.link} key={item.id} className="group relative aspect-[3/4] w-full overflow-hidden bg-[#151515] block border border-white/5 hover:border-primary/50 transition-all duration-500">
                {/* Background Image/Placeholder */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#050505] z-10 opacity-80" />
                
                {/* Fallback pattern se não tiver imagem real */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/20 to-transparent group-hover:scale-110 transition-transform duration-700" />
                
                {/* Se a imagem for real (atualmente usa a garrafa distorcida, vou usar object-cover) */}
                <Image
                   src={item.image}
                   alt={item.username}
                   fill
                   className="object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500 group-hover:scale-105"
                />

                {/* Content */}
                <div className="absolute bottom-0 left-0 w-full p-6 z-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h4 className="font-anton text-xl text-primary uppercase tracking-wide drop-shadow-[0_0_5px_rgba(182,255,0,0.5)]">
                    {item.username}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-white text-xs">▶</span>
                    <span className="font-geist font-bold text-sm text-white tracking-widest">
                      {item.metric}
                    </span>
                  </div>
                </div>

                {/* Hover Glow Edge */}
                <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/100 z-30 transition-colors duration-300 shadow-[inset_0_0_20px_rgba(182,255,0,0.2)] opacity-0 group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
