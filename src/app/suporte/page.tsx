"use client";

import { Button } from "@/components/ui/button";
import { HelpCircle, Package, AlertCircle, ChevronDown, MessageSquare } from "lucide-react";

export default function SuportePage() {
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
            CENTRAL DE COMANDO
          </span>
          <h1 className="font-anton text-6xl md:text-8xl lg:text-[9rem] leading-[0.85] uppercase drop-shadow-2xl mb-8">
            <span className="text-white block">SUPORTE &</span>
            <span className="text-primary block drop-shadow-[0_0_15px_rgba(182,255,0,0.4)]">FAQ</span>
          </h1>
          <p className="font-geist text-base md:text-lg text-white/70 leading-relaxed font-light max-w-2xl mx-auto">
            Dúvidas sobre entregas, pedidos ou sobre a fórmula do Goró Mansão? Nossa equipe técnica está de prontidão para resolver qualquer anomalia no seu protocolo.
          </p>
        </div>
      </section>

      {/* 2. FAQ SECTION */}
      <section className="w-full py-16 px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          
          <div className="flex justify-between items-end border-b border-white/10 pb-4 mb-12">
            <h2 className="font-anton text-3xl md:text-4xl uppercase text-white flex items-center gap-3">
              <HelpCircle className="w-6 h-6 text-primary" />
              DÚVIDAS FREQUENTES
            </h2>
            <span className="font-geist text-[10px] md:text-xs text-white/50 uppercase tracking-widest font-mono">
              [ FAQ-DATABASE ]
            </span>
          </div>

          <div className="w-full space-y-4">
            {/* FAQ Item 1 */}
            <div className="group border border-white/10 bg-[#131313]/50 backdrop-blur-sm p-6 md:p-8 transition-all hover:border-primary/50 hover:bg-[#131313] border-l-2 border-l-primary/30 hover:border-l-primary cursor-default">
              <div className="flex items-start gap-4">
                <Package className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl md:text-2xl font-anton text-white uppercase mb-3 tracking-wide">
                    Como funciona a entrega?
                  </h3>
                  <p className="text-white/60 font-geist text-sm md:text-base leading-relaxed">
                    Entregamos para todo o Brasil. O prazo varia conforme o seu CEP e a modalidade escolhida no momento da compra. Pedidos confirmados até as 14h são despachados no mesmo dia, entrando diretamente no nosso fluxo logístico prioritário.
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ Item 2 */}
            <div className="group border border-white/10 bg-[#131313]/50 backdrop-blur-sm p-6 md:p-8 transition-all hover:border-[#B026FF]/50 hover:bg-[#131313] border-l-2 border-l-[#B026FF]/30 hover:border-l-[#B026FF] cursor-default">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-[#B026FF] shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl md:text-2xl font-anton text-white uppercase mb-3 tracking-wide">
                    O produto tem taurina?
                  </h3>
                  <p className="text-white/60 font-geist text-sm md:text-base leading-relaxed">
                    Negativo. O Goró Mansão é focado em Redução de Danos, portanto é <strong className="text-white">Zero Cafeína</strong> e <strong className="text-white">Zero Taurina</strong>, formulado para você aproveitar ao máximo, manter a energia da festa e acordar sem taquicardia ou "crash" no dia seguinte.
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ Item 3 */}
            <div className="group border border-white/10 bg-[#131313]/50 backdrop-blur-sm p-6 md:p-8 transition-all hover:border-primary/50 hover:bg-[#131313] border-l-2 border-l-primary/30 hover:border-l-primary cursor-default">
              <div className="flex items-start gap-4">
                <MessageSquare className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl md:text-2xl font-anton text-white uppercase mb-3 tracking-wide">
                    Tive um problema com meu pedido. E agora?
                  </h3>
                  <p className="text-white/60 font-geist text-sm md:text-base leading-relaxed">
                    Fique tranquilo, nossa equipe de resposta tática está pronta para resolver. Envie uma mensagem pelo formulário abaixo ou diretamente pelo nosso WhatsApp de atendimento, informando imediatamente o código de rastreio ou número do seu pedido.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CONTACT FORM SECTION */}
      <section id="abrir-chamado" className="w-full py-16 px-6 md:px-12 bg-[#090909] border-t border-white/5 relative z-10">
        <div className="max-w-3xl mx-auto relative">
          
          {/* Marcadores HUD Cantos */}
          <div className="absolute -top-4 -left-4 w-4 h-4 border-t-2 border-l-2 border-primary/50" />
          <div className="absolute -top-4 -right-4 w-4 h-4 border-t-2 border-r-2 border-primary/50" />
          <div className="absolute -bottom-4 -left-4 w-4 h-4 border-b-2 border-l-2 border-primary/50" />
          <div className="absolute -bottom-4 -right-4 w-4 h-4 border-b-2 border-r-2 border-primary/50" />

          <div className="bg-[#111] border border-white/5 p-8 md:p-12 relative overflow-hidden group">
            {/* Efeito Scanline */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none opacity-20" />
            
            <h2 className="text-4xl md:text-5xl font-anton text-white uppercase mb-2 text-center relative z-10">
              ABRIR CHAMADO
            </h2>
            <p className="text-primary font-geist text-xs uppercase tracking-widest text-center mb-8 relative z-10">
              [ TRANSMISSÃO DIRETA PARA QG ]
            </p>

            <form className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-geist text-xs text-white/50 uppercase tracking-widest">NOME COMPLETO</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#050505] border border-white/10 p-4 text-white font-sans focus:outline-none focus:border-primary transition-colors hover:border-white/20"
                    placeholder="DIGITE SEU NOME"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-geist text-xs text-white/50 uppercase tracking-widest">E-MAIL TÁTICO</label>
                  <input 
                    type="email" 
                    className="w-full bg-[#050505] border border-white/10 p-4 text-white font-sans focus:outline-none focus:border-primary transition-colors hover:border-white/20"
                    placeholder="DIGITE SEU E-MAIL"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="font-geist text-xs text-white/50 uppercase tracking-widest">RELATÓRIO / MENSAGEM</label>
                <textarea 
                  rows={5}
                  className="w-full bg-[#050505] border border-white/10 p-4 text-white font-sans focus:outline-none focus:border-primary transition-colors resize-none hover:border-white/20"
                  placeholder="DESCREVA O PROBLEMA OU DÚVIDA COM DETALHES..."
                />
              </div>

              <div className="pt-4">
                <Button 
                  type="button" 
                  className="w-full h-auto bg-primary text-[#0B0B0B] font-anton text-xl py-5 uppercase tracking-widest rounded-none hover:bg-[#c9ff33] hover:shadow-[0_0_25px_rgba(182,255,0,0.4)] transition-all duration-300"
                >
                  TRANSMITIR DADOS
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
}

