import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type SlotState = "free" | "busy" | "next";

const daySlots: { time: string; state: SlotState; hideOnMobile?: boolean }[] = [
  { time: "09:00", state: "busy" },
  { time: "09:30", state: "free", hideOnMobile: true },
  { time: "10:00", state: "busy" },
  { time: "11:00", state: "free", hideOnMobile: true },
  { time: "11:30", state: "busy" },
  { time: "13:00", state: "free", hideOnMobile: true },
  { time: "14:00", state: "next" },
  { time: "14:30", state: "busy" },
  { time: "15:30", state: "free", hideOnMobile: true },
  { time: "16:00", state: "free" },
  { time: "16:30", state: "busy", hideOnMobile: true },
];

function Tick({ state }: { state: SlotState }) {
  if (state === "next") {
    return (
      <span className="flex items-end gap-[5px]" aria-hidden="true">
        <span className="block w-[3px] h-[4.5rem] bg-primary" />
        <span className="block w-[3px] h-[4.5rem] bg-primary" />
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className={cn("block w-[2px]", state === "free" ? "h-14 bg-foreground/80" : "h-4 bg-foreground/30")}
    />
  );
}

export function HeroSection() {
  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden">
      <div className="container mx-auto flex flex-1 flex-col justify-between pt-28 pb-10 sm:pt-32">
        {/* Top: offer + readout */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <h1 className="font-display text-[2.8rem] leading-[0.98] font-medium uppercase tracking-[0.01em] text-foreground sm:text-7xl lg:text-[5.5rem]">
              O dia num
              <br />
              <span className="text-primary">trilho</span> só.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Corte, barba e combo com preço e duração na etiqueta. Você escolhe o
              horário na régua do dia, paga no PIX e recebe a confirmação no
              WhatsApp — sem fila de conversa.
            </p>
          </div>

          <div className="lg:col-span-4 lg:self-start lg:pt-4">
            <div className="border border-border bg-card p-6">
              <div className="font-mono text-[11px] font-medium tracking-[0.24em] text-muted-foreground">
                PRÓXIMO SLOT LIVRE
              </div>
              <div className="mt-3 font-mono text-5xl font-semibold tabular-nums text-foreground">
                14<span className="text-primary">:</span>00
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                hoje · cadeira 1 · corte masculino, 30 min
              </p>
              <p className="mt-4 border-t border-border pt-3 font-mono text-[11px] tracking-[0.14em] text-muted-foreground/80">
                GRADE DE DEMONSTRAÇÃO
              </p>
            </div>
          </div>
        </div>

        {/* The rail */}
        <div className="mt-10 sm:mt-14">
          <div className="relative pb-8" role="img" aria-label="Régua do dia: horários livres em linhas altas, ocupados em linhas curtas, próximo horário livre destacado em amarelo às 14 horas.">
            <div className="absolute inset-x-0 bottom-8 h-px bg-foreground/30" aria-hidden="true" />
            <div className="flex items-end justify-between">
              {daySlots.map((slot, i) => (
                <div
                  key={slot.time}
                  className={cn("rail-land flex flex-col items-center gap-3", slot.hideOnMobile && "hidden md:flex")}
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <Tick state={slot.state} />
                  <span
                    className={cn(
                      "font-mono text-xs tabular-nums",
                      slot.state === "next" ? "font-bold text-primary" : slot.state === "busy" ? "text-muted-foreground/70" : "text-muted-foreground"
                    )}
                  >
                    {slot.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-row flex-wrap gap-3 sm:gap-4">
              <Button variant="hero" size="lg" className="h-12 px-6 text-base sm:h-14 sm:px-10 sm:text-lg" asChild>
                <Link id="hero-reserve" to="/agendar" className="flex items-center gap-3">
                  Reservar 14:00
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="h-12 px-6 text-base sm:h-14 sm:px-10 sm:text-lg" asChild>
                <Link to="/servicos">VER SERVIÇOS</Link>
              </Button>
            </div>

            <div className="hidden gap-6 font-mono text-[11px] tracking-[0.12em] text-muted-foreground md:flex" aria-hidden="true">
              <span className="flex items-center gap-2">
                <span className="block w-[2px] h-3 bg-foreground/80" /> LIVRE
              </span>
              <span className="flex items-center gap-2">
                <span className="block w-[2px] h-3 bg-foreground/30" /> OCUPADO
              </span>
              <span className="flex items-center gap-2">
                <span className="flex gap-[3px]"><span className="block w-[2px] h-3 bg-primary" /><span className="block w-[2px] h-3 bg-primary" /></span>
                <span className="text-primary">ESCOLHIDO</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
