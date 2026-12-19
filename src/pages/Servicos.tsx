import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import degradeImg from "@/assets/service-degrade.jpg";
import barbaImg from "@/assets/service-barba.jpg";
import comboImg from "@/assets/service-combo.jpg";

const featured = [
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
    tag: "Mais pedido",
  },
];

const others = [
  {
    title: "Hidratação Capilar",
    description: "Tratamento profundo para cabelos ressecados. Deixa os fios macios e brilhantes.",
    price: "R$ 40",
    duration: "20 min",
  },
  {
    title: "Pigmentação de Barba",
    description: "Cobertura de falhas e fios brancos para uma barba mais uniforme e jovem.",
    price: "R$ 50",
    duration: "30 min",
  },
  {
    title: "Corte Infantil",
    description: "Cortes para crianças até 12 anos. Atendimento paciente e ambiente acolhedor.",
    price: "R$ 35",
    duration: "25 min",
  },
];

export default function Servicos() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <section className="border-b border-border py-12 sm:py-16">
          <div className="container mx-auto">
            <h1 className="font-display text-4xl font-medium uppercase leading-[1.02] tracking-[0.02em] text-foreground sm:text-6xl">
              Serviços e preços<span className="text-primary">.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              Preço fechado e duração cravada em cada serviço. Escolha o seu
              e o horário aparece na mesma tela.
            </p>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="container mx-auto">
            <div className="grid gap-5 md:grid-cols-3">
              {featured.map((service) => (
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
                    {service.tag && (
                      <span className="absolute right-4 top-4 bg-primary px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-primary-foreground">
                        {service.tag}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h2 className="font-display text-2xl font-medium uppercase tracking-[0.03em] text-foreground">
                      {service.title}
                    </h2>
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

            <h2 className="mb-2 mt-16 font-display text-3xl font-medium uppercase tracking-[0.02em] text-foreground">
              Também fazemos
            </h2>
            <div className="border-t border-border">
              {others.map((service) => (
                <div
                  key={service.title}
                  className="grid items-center gap-4 border-b border-border py-6 sm:grid-cols-[1fr_auto_auto] sm:gap-8"
                >
                  <div>
                    <h3 className="font-display text-2xl font-medium uppercase tracking-[0.03em] text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-1 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-5 sm:block sm:text-right">
                    <span className="font-mono text-xl font-semibold tabular-nums text-foreground">
                      {service.price}
                    </span>
                    <span className="block font-mono text-xs tracking-[0.14em] text-muted-foreground">
                      {service.duration.toUpperCase()}
                    </span>
                  </div>
                  <Button variant="outline" className="w-full sm:w-auto" asChild>
                    <Link to={`/agendar?servico=${encodeURIComponent(service.title)}`} className="flex items-center justify-center gap-2">
                      Agendar
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border py-14">
          <div className="container mx-auto flex flex-wrap items-end justify-between gap-8">
            <div>
              <h2 className="font-display text-3xl font-medium uppercase tracking-[0.02em] text-foreground sm:text-4xl">
                Não achou o seu?
              </h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                Serviços personalizados combinamos na conversa — sem compromisso.
              </p>
            </div>
            <Button variant="hero" size="lg" className="w-full sm:w-auto" asChild>
              <Link to="/contato">Falar conosco</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
