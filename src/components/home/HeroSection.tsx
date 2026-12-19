import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-barbershop.jpg";

export function HeroSection() {
  return (
    <section className="relative flex min-h-svh flex-col justify-end overflow-hidden">
      {/* Immersive barbershop photo */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Interior premium de barbearia com cadeiras de couro e espelhos iluminados"
          className="h-full w-full object-cover object-center"
        />
        {/* legibility scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/25" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-background/20 to-transparent" aria-hidden="true" />
      </div>

      <div className="container relative z-10 pb-12 pt-40 sm:pb-16">
        <div className="max-w-3xl">
          <h1 className="font-display text-[2.9rem] font-semibold uppercase leading-[0.98] tracking-[0.01em] text-foreground sm:text-7xl lg:text-[5.5rem]">
            O corte que
            <br />
            define sua
            <br />
            <span className="text-primary">presença</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/85 sm:text-lg">
            Degradê preciso, barba com toalha quente e combo VIP — agende online
            em menos de um minuto, pague no PIX e chegue só para sentar na cadeira.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button variant="hero" size="xl" className="w-full sm:w-auto" asChild>
              <Link id="hero-reserve" to="/agendar" className="flex items-center justify-center gap-3">
                Agendar horário
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="xl" className="w-full border-foreground/40 bg-background/50 hover:border-foreground sm:w-auto" asChild>
              <Link to="/servicos">Ver serviços</Link>
            </Button>
          </div>

          <p className="mt-6 font-mono text-[11px] tracking-[0.18em] text-foreground/70">
            SEG—SÁB · 9H ÀS 18H · PIX · CARTÃO · NO LOCAL
          </p>
        </div>
      </div>
    </section>
  );
}
