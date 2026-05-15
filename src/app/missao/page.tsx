import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function MissaoPage() {
  return (
    <main className="flex-1 flex flex-col relative bg-[#0a0a0a] min-h-screen overflow-hidden py-24 px-6 sm:px-12">
      {/* Background ambient glow */}
      <div className="absolute top-0 left-1/4 w-3/4 h-3/4 bg-[radial-gradient(circle_at_center,rgba(204,255,0,0.05),transparent_70%)] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(circle_at_center,rgba(136,2,234,0.03),transparent_70%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-stretch">
        
        {/* Left Column: Content */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-12">
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_8px_rgba(204,255,0,0.8)]" />
              <span className="text-primary font-heading text-sm tracking-[0.2em]">
                PROTOCOLO ATIVADO · MISSÃO DA MANSÃO
              </span>
            </div>
            
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-heading text-white leading-[0.85] uppercase tracking-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              NOSSA<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-500">MISSÃO</span>
            </h1>
          </div>

          <div className="space-y-6 flex-1">
            {/* Card 01 */}
            <div className="group relative bg-black/40 border border-zinc-800/50 p-6 overflow-hidden transition-all duration-300 hover:border-primary/40 border-l-2 border-l-primary">
              <div className="absolute inset-0 bg-primary/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 space-y-3">
                <h3 className="text-primary font-heading text-lg tracking-widest uppercase">
                  01 // ORIGEM DO PROTOCOLO
                </h3>
                <p className="text-zinc-400 font-sans text-sm md:text-base leading-relaxed">
                  O Goró Mansão não é apenas uma bebida; é um movimento. Nascemos da necessidade de oferecer uma alternativa viável para quem busca noites intensas e experiências autênticas, sem comprometer a saúde e o bem-estar a longo prazo.
                </p>
              </div>
            </div>

            {/* Card 02 */}
            <div className="group relative bg-black/40 border border-zinc-800/50 p-6 overflow-hidden transition-all duration-300 hover:border-primary/40 border-l-2 border-l-primary/50 hover:border-l-primary">
              <div className="absolute inset-0 bg-primary/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 space-y-3">
                <h3 className="text-primary font-heading text-lg tracking-widest uppercase opacity-90 group-hover:opacity-100 transition-opacity">
                  02 // PERFORMANCE E IDENTIDADE
                </h3>
                <p className="text-zinc-400 font-sans text-sm md:text-base leading-relaxed">
                  Nosso foco principal é a Redução de Danos. Por isso, desenvolvemos uma fórmula revolucionária: Zero Cafeína e Zero Taurina. Acreditamos que você pode atingir o ápice da sua energia sem recorrer a estimulantes artificiais que sobrecarregam o seu sistema.
                </p>
              </div>
            </div>

            {/* Card 03 */}
            <div className="group relative bg-black/40 border border-zinc-800/50 p-6 overflow-hidden transition-all duration-300 hover:border-primary/40 border-l-2 border-l-primary/30 hover:border-l-primary">
              <div className="absolute inset-0 bg-primary/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 space-y-3">
                <h3 className="text-primary font-heading text-lg tracking-widest uppercase opacity-80 group-hover:opacity-100 transition-opacity">
                  03 // QUEBRADA DE ELITE
                </h3>
                <p className="text-zinc-400 font-sans text-sm md:text-base leading-relaxed">
                  A história da bebida se confunde com a história das melhores festas e encontros da nossa comunidade. Uma fórmula pensada para harmonizar, dar sabor e manter o "Cyber-Lux" lifestyle de maneira sustentável e poderosa.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8">
            <Button className="bg-primary text-[#131313] font-heading text-xl uppercase tracking-[0.15em] px-10 py-8 rounded-none hover:bg-primary hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(204,255,0,0.3)] transition-all duration-300 relative overflow-hidden group">
              <span className="relative z-10">Conhecer o Protocolo</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </Button>
          </div>
        </div>

        {/* Right Column: HUD Frame & Product */}
        <div className="lg:col-span-5 relative w-full mt-12 lg:mt-0 flex flex-col h-full min-h-[500px] lg:min-h-[700px]">
          <div className="relative flex-1 bg-[#050505]/80 backdrop-blur-sm border border-zinc-800/80 p-8 flex items-center justify-center overflow-hidden group">
            
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/50" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/50" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/50" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/50" />

            {/* HUD Texts */}
            <div className="absolute top-4 left-6 text-primary font-heading text-xs tracking-widest uppercase opacity-70">
              STATUS: ONLINE
            </div>
            <div className="absolute top-4 right-6 text-primary font-heading text-xs tracking-widest uppercase opacity-70">
              TEMP: -4°C
            </div>
            <div className="absolute bottom-4 right-6 text-primary font-heading text-xs tracking-widest uppercase opacity-70">
              VOL: 1L
            </div>
            <div className="absolute bottom-4 left-6 text-primary font-heading text-xs tracking-widest uppercase opacity-70 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-ping" />
              MISSION: ACTIVE
            </div>

            {/* Crosshairs & Lines */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-primary/10 -translate-y-1/2 pointer-events-none" />
            <div className="absolute top-0 left-1/2 w-[1px] h-full bg-primary/10 -translate-x-1/2 pointer-events-none" />

            {/* Product Center Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(204,255,0,0.12),transparent_60%)] animate-pulse" style={{ animationDuration: '4s' }} />

            {/* Product Image */}
            <div className="relative z-10 w-full max-w-[280px] aspect-[1/2] animate-in slide-in-from-bottom-8 duration-1000 ease-out">
              <div className="relative w-full h-full drop-shadow-[0_0_25px_rgba(204,255,0,0.15)] group-hover:drop-shadow-[0_0_40px_rgba(204,255,0,0.25)] transition-all duration-700">
                <Image
                  src="/6-garrafa-original.png"
                  alt="Garrafa Goró Mansão"
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 500px"
                  priority
                />
              </div>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}
