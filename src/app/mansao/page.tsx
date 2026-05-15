"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Users, Zap, Award } from "lucide-react";
import { PURCHASE_URL } from "@/components/Header";

const CONTACT_URL = "/suporte";

const dnaCards = [
  {
    label: "LAB-TESTED EVENTS",
    title: "FESTAS ÉPICAS",
    description: "Momentos únicos, muita energia e experiências marcantes que fazem parte da essência da Mansão Maromba.",
    icon: Zap,
    hasButton: false,
  },
  {
    label: "ELITE COMMUNITY",
    title: "NOSSA FAMÍLIA",
    description: "Um grupo unido por amizade, evolução e parceria, onde cada pessoa contribui para fortalecer a vibe da casa.",
    icon: Users,
    hasButton: false,
    image: "/bottle.png", // Usando fallback visual
  },
  {
    label: "CONTINUOUS OPTIMIZATION",
    title: "O LIFESTYLE",
    description: "Treino, disciplina, diversão e criação de conteúdo se misturam em uma rotina intensa e cheia de personalidade.",
    icon: Award,
    hasButton: true,
  },
];

export default function MansaoPage() {
  const scrollToFamily = () => {
    document.getElementById("familia")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full flex flex-col bg-[#0B0B0B] min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative w-full pt-20 pb-16 px-6 md:px-12 overflow-hidden">
        {/* Glow de fundo */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#B026FF]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col pt-10">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
            {/* Esquerda: Títulos e Texto */}
            <div className="max-w-3xl">
              <span className="font-geist text-primary text-xs md:text-sm font-bold tracking-widest uppercase mb-4 block">
                — A MANSÃO SABOR TOURO
              </span>
              <h1 className="font-anton text-6xl md:text-8xl lg:text-[10rem] leading-[0.85] uppercase drop-shadow-2xl mb-8">
                <span className="text-white block">MANSÃO</span>
                <span className="text-primary block drop-shadow-[0_0_15px_rgba(182,255,0,0.4)]">MAROMBA</span>
              </h1>
              <p className="font-geist text-base md:text-lg text-white/70 leading-relaxed font-light max-w-2xl">
                A Mansão Maromba, criada pelo Toguro, é um projeto que une lifestyle, treino, entretenimento e convivência entre influenciadores. O espaço ficou conhecido por reunir pessoas focadas em evolução física, criação de conteúdo e superação pessoal, tornando-se uma referência dentro do universo fitness e digital no Brasil.
              </p>
            </div>

            {/* Direita: Marcador Técnico */}
            <div className="hidden md:flex flex-col items-end text-right border-r-2 border-primary/30 pr-4 opacity-80">
              <span className="font-anton text-6xl text-white/10 leading-none">01</span>
              <span className="font-geist text-[10px] text-primary uppercase tracking-widest mt-1">AGGRESSIVE EXCELLENCE</span>
            </div>
          </div>

          {/* Banner Image */}
          <div className="w-full h-64 md:h-96 mt-16 relative overflow-hidden bg-[#131313] border border-white/5 group">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent opacity-30 group-hover:scale-105 transition-transform duration-700 z-20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent z-10" />
            <Image 
              src="/7-foto-mansao-maromba.png"
              alt="Mansão Maromba Agressive Excellence"
              fill
              className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </section>

      {/* 2. SEÇÃO NOSSO DNA */}
      <section className="w-full py-24 px-6 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex justify-between items-end border-b border-white/10 pb-4 mb-12">
            <h2 className="font-anton text-4xl md:text-5xl uppercase text-white">
              NOSSO DNA
            </h2>
            <span className="font-geist text-[10px] md:text-xs text-white/50 uppercase tracking-widest font-mono">
              [ PROTOCOL-V.4.02 ]
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dnaCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div key={idx} className="group relative bg-[#131313]/50 backdrop-blur-md border border-white/5 p-8 flex flex-col h-[380px] hover:border-primary/30 transition-all duration-300">
                  <div className="flex justify-between items-start mb-12">
                    <span className="font-geist text-[10px] text-primary/70 uppercase tracking-widest font-bold">
                      {card.label}
                    </span>
                    <Icon className="text-white/20 group-hover:text-primary transition-colors w-5 h-5" />
                  </div>
                  
                  {card.image && (
                     <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500 overflow-hidden z-0">
                       <Image src={card.image} alt={card.title} fill className="object-cover blur-sm scale-110 group-hover:scale-100 transition-transform duration-700" />
                     </div>
                  )}

                  <div className="relative z-10 mt-auto">
                    <h3 className="font-anton text-3xl text-white uppercase tracking-wide mb-4">
                      {card.title}
                    </h3>
                    <p className="font-geist text-sm text-white/60 leading-relaxed font-light mb-6">
                      {card.description}
                    </p>

                    {card.hasButton && (
                      <button onClick={scrollToFamily} className="flex items-center gap-2 border border-white/20 px-4 py-2 text-xs text-white uppercase font-anton tracking-widest hover:border-primary hover:text-primary transition-all duration-300">
                        PROTOCOL <ArrowUpRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                  
                  {/* Linha neon em baixo */}
                  <div className={`absolute bottom-0 left-0 h-[2px] bg-primary/80 group-hover:bg-primary shadow-[0_0_10px_rgba(182,255,0,0.5)] transition-all ${idx === 1 ? 'w-full bg-[#B026FF]/80 group-hover:bg-[#B026FF] shadow-[0_0_10px_rgba(176,38,255,0.5)]' : 'w-24'}`} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SEÇÃO PRODUTO / FAMÍLIA */}
      <section id="familia" className="w-full py-24 px-6 md:px-12 bg-[#090909] relative border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          
          {/* Esquerda: Garrafa / Produto */}
          <div className="w-full lg:w-1/2 relative">
            <div className="aspect-[4/5] md:aspect-square relative w-full bg-[#111] rounded-lg border border-white/5 overflow-hidden flex items-center justify-center group">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
              {/* Glows */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 blur-[80px]" />
              <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-[#B026FF]/20 blur-[60px]" />
              
              <Image 
                src="/8-foto-mansao-maromba-unida.png"
                alt="Família Mansão Maromba"
                fill
                className="object-cover z-10 group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Direita: Textos */}
          <div className="w-full lg:w-1/2 flex flex-col space-y-8">
            <h2 className="font-anton text-5xl md:text-6xl lg:text-7xl uppercase leading-[0.9]">
              <span className="text-white block">FAMÍLIA +</span>
              <span className="text-[#B026FF] block drop-shadow-[0_0_15px_rgba(176,38,255,0.4)]">FALADA DO BRASIL</span>
            </h2>

            <p className="font-geist text-base md:text-lg text-white/70 font-light leading-relaxed">
              A Mansão Maromba reúne personalidades, histórias e momentos que movimentam as redes todos os dias. Mais do que uma casa, é um lifestyle que mistura amizade, evolução, entretenimento e muita energia.
            </p>

            {/* Indicadores */}
            <div className="flex flex-col sm:flex-row gap-8 py-6 border-y border-white/10">
              <div className="border-l-2 border-primary pl-4">
                <span className="font-anton text-3xl text-primary block">100%</span>
                <span className="font-geist text-xs text-white/50 uppercase tracking-widest font-bold">COMPROMISSO E AZEITE</span>
              </div>
              <div className="border-l-2 border-[#B026FF] pl-4">
                <span className="font-anton text-3xl text-[#B026FF] block">ELITE</span>
                <span className="font-geist text-xs text-white/50 uppercase tracking-widest font-bold">FOCO, ENERGIA, RELACIONAMENTO</span>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <Link 
                href={CONTACT_URL}
                className="inline-block bg-primary text-[#0B0B0B] font-anton text-xl md:text-2xl px-10 py-4 uppercase tracking-widest hover:bg-[#c9ff33] hover:shadow-[0_0_25px_rgba(182,255,0,0.5)] transition-all duration-300"
              >
                ENTRE EM CONTATO CONOSCO!
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 4. CTA FINAL */}
      <section className="w-full py-32 px-6 md:px-12 bg-[#0B0B0B] relative text-center">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
        
        <div className="max-w-3xl mx-auto relative z-10 flex flex-col items-center">
          <h2 className="font-anton text-5xl md:text-6xl text-primary uppercase drop-shadow-[0_0_10px_rgba(182,255,0,0.3)] mb-6">
            QUER EVOLUIR DE NÍVEL?
          </h2>
          <p className="font-geist text-base md:text-lg text-white/70 font-light leading-relaxed mb-10">
            Experimente a bebida Mansão Maromba e sinta a energia para ir além na sua rotina. Uma escolha feita para quem busca mais atitude, intensidade e evolução todos os dias.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <a 
              href={PURCHASE_URL}
              className="w-full sm:w-auto bg-primary text-[#0B0B0B] font-anton text-lg px-8 py-4 uppercase tracking-widest hover:bg-[#c9ff33] hover:shadow-[0_0_25px_rgba(182,255,0,0.5)] transition-all duration-300"
            >
              ADQUIRA AGORA!
            </a>
            <Link 
              href="/missao"
              className="w-full sm:w-auto border-2 border-white/20 text-white font-anton text-lg px-8 py-4 uppercase tracking-widest hover:border-white hover:bg-white/5 transition-all duration-300"
            >
              NOSSA MISSÃO
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
