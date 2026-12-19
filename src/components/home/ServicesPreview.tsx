import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock } from "lucide-react";
import degradeImg from "@/assets/service-degrade.jpg";
import barbaImg from "@/assets/service-barba.jpg";
import comboImg from "@/assets/service-combo.jpg";

const services = [
  {
    title: "Corte Degradê",
    description: "Fade preciso na máquina, acabamento na navalha e finalização feita para durar.",
    price: "R$ 45",
    duration: "30 min",
    image: degradeImg,
    alt: "Barbeiro fazendo degradê com máquina na nuca do cliente",
    pos: "object-center",
  },
  {
    title: "Barba com Toalha Quente",
    description: "Toalha quente, navalha e desenho preciso — o ritual completo de barba clássica.",
    price: "R$ 35",
    duration: "25 min",
    image: barbaImg,
    alt: "Cliente relaxado recebendo barbear com espuma e pincel, toalha sobre o corpo",
    pos: "object-[center_30%]",
  },
  {
    title: "Combo VIP",
    description: "Corte degradê + barba com toalha quente numa visita só, com desconto especial.",
    price: "R$ 70",
    duration: "50 min",
    image: comboImg,
    alt: "Barbeiro finalizando corte com tesoura e pente em cliente com barba",
    pos: "object-center",
  },
];

export function ServicesPreview() {
  return (
    <section className="border-t border-border py-16 sm:py-24">
      <div className="container mx-auto">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5 sm:mb-14">
          <h2 className="font-display text-4xl font-medium uppercase leading-[1.02] tracking-[0.02em] text-foreground sm:text-5xl">
            Serviços em
            <br />
            destaque<span className="text-primary">.</span>
          </h2>
          <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">
            Preço fechado, duração cravada. Escolha, agende e pague no PIX ou no local.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group flex flex-col overflow-hidden border border-border bg-card transition-colors hover:border-primary/60"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${service.pos}`}
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-card to-transparent" aria-hidden="true" />
                <span className="absolute left-4 top-4 border border-foreground/25 bg-background/70 px-3 py-1.5 font-mono text-sm font-semibold tabular-nums text-foreground">
                  {service.price}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-2xl font-medium uppercase tracking-[0.03em] text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <p className="mt-4 flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-muted-foreground">
                  <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                  {service.duration.toUpperCase()}
                </p>
                <Button variant="hero" size="lg" className="mt-5 w-full" asChild>
                  <Link to={`/agendar?servico=${encodeURIComponent(service.title)}`}>
                    Agendar
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Button variant="outline" size="lg" className="w-full sm:w-auto" asChild>
            <Link to="/servicos" className="flex items-center justify-center gap-2">
              Ver todos os serviços
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
