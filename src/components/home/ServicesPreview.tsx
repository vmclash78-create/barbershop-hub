import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const services = [
  {
    title: "Corte Masculino",
    description: "Cortes modernos e clássicos com técnicas atualizadas. Lavagem e finalização inclusas.",
    price: "R$ 45",
    duration: "30 min",
    line: "bg-[hsl(var(--cyan-line))]",
  },
  {
    title: "Barba Completa",
    description: "Modelagem, aparagem e hidratação da barba, com navalha e toalha quente.",
    price: "R$ 35",
    duration: "25 min",
    line: "bg-[hsl(var(--green-line))]",
  },
  {
    title: "Combo Completo",
    description: "Corte + barba com desconto especial. A visita completa, sem sair da cadeira.",
    price: "R$ 70",
    duration: "50 min",
    line: "bg-[hsl(var(--sodium))]",
  },
];

export function ServicesPreview() {
  return (
    <section className="border-t border-border py-24">
      <div className="container mx-auto">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-4xl font-medium uppercase leading-[1.02] tracking-[0.02em] text-foreground sm:text-5xl">
            Serviços, com
            <br />
            etiqueta<span className="text-primary">.</span>
          </h2>
          <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">
            Preço fechado e duração cravada na etiqueta de cada serviço.
            O que você reserva é o que você paga.
          </p>
        </div>

        <div className="border-t border-border">
          {services.map((service) => (
            <Link
              key={service.title}
              to={`/agendar?servico=${encodeURIComponent(service.title)}`}
              className="group grid items-center gap-4 border-b border-border py-7 transition-colors hover:bg-card sm:grid-cols-[auto_1fr_auto_auto] sm:gap-8 sm:px-4"
            >
              <span className={`block h-10 w-[3px] ${service.line} opacity-70 transition-opacity group-hover:opacity-100`} aria-hidden="true" />
              <span>
                <span className="block font-display text-3xl font-medium uppercase tracking-[0.03em] text-foreground">
                  {service.title}
                </span>
                <span className="mt-1 block max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                  {service.description}
                </span>
              </span>
              <span className="text-left sm:text-right">
                <span className="block font-mono text-2xl font-semibold tabular-nums text-foreground">
                  {service.price}
                </span>
                <span className="mt-1 block font-mono text-xs tracking-[0.14em] text-muted-foreground">
                  {service.duration.toUpperCase()}
                </span>
              </span>
              <span className="hidden h-11 w-11 items-center justify-center border border-border text-muted-foreground transition-colors group-hover:border-primary group-hover:text-primary sm:flex">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <Button variant="outline" size="lg" asChild>
            <Link to="/servicos" className="flex items-center gap-2">
              VER TODOS OS SERVIÇOS
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
