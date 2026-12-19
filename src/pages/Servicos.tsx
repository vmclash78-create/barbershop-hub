import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Corte Masculino",
    description: "Cortes modernos e clássicos executados com precisão. Inclui lavagem e finalização com produtos premium.",
    price: "R$ 45",
    duration: "30 min",
    line: "bg-[hsl(var(--cyan-line))]",
  },
  {
    title: "Barba Completa",
    description: "Modelagem, aparagem e hidratação da barba com toalha quente e produtos especializados.",
    price: "R$ 35",
    duration: "25 min",
    line: "bg-[hsl(var(--green-line))]",
  },
  {
    title: "Combo Completo",
    description: "Corte + barba com desconto especial. O pacote mais pedido pelos nossos clientes.",
    price: "R$ 70",
    duration: "50 min",
    popular: true,
    line: "bg-[hsl(var(--sodium))]",
  },
  {
    title: "Hidratação Capilar",
    description: "Tratamento profundo para cabelos ressecados. Deixa os fios macios e brilhantes.",
    price: "R$ 40",
    duration: "20 min",
    line: "bg-[hsl(var(--violet))]",
  },
  {
    title: "Pigmentação de Barba",
    description: "Cobertura de falhas e fios brancos para uma barba mais uniforme e jovem.",
    price: "R$ 50",
    duration: "30 min",
    line: "bg-[hsl(var(--orange-line))]",
  },
  {
    title: "Corte Infantil",
    description: "Cortes para crianças até 12 anos. Atendimento paciente e ambiente acolhedor.",
    price: "R$ 35",
    duration: "25 min",
    line: "bg-[hsl(var(--red-line))]",
  },
];

export default function Servicos() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <section className="border-b border-border py-16">
          <div className="container mx-auto">
            <h1 className="font-display text-5xl font-medium uppercase leading-[1.02] tracking-[0.02em] text-foreground sm:text-6xl">
              Serviços e preços<span className="text-primary">.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              Todos com preço fechado e duração cravada. Escolha o serviço
              e o horário aparece na mesma tela.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto">
            <div className="border-t border-border">
              {services.map((service) => (
                <div
                  key={service.title}
                  className={cn(
                    "grid items-center gap-5 border-b border-border py-7 sm:grid-cols-[auto_1fr_auto_auto] sm:gap-8",
                    service.popular && "bg-card px-4"
                  )}
                >
                  <span className={`block h-10 w-[3px] ${service.line}`} aria-hidden="true" />
                  <div>
                    <h2 className="flex flex-wrap items-center gap-3 font-display text-3xl font-medium uppercase tracking-[0.03em] text-foreground">
                      {service.title}
                      {service.popular && (
                        <span className="border border-primary px-2 py-1 font-mono text-[10px] font-bold tracking-[0.18em] text-primary">
                          MAIS PEDIDO
                        </span>
                      )}
                    </h2>
                    <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <span className="block font-mono text-2xl font-semibold tabular-nums text-foreground">
                      {service.price}
                    </span>
                    <span className="mt-1 block font-mono text-xs tracking-[0.14em] text-muted-foreground">
                      {service.duration.toUpperCase()}
                    </span>
                  </div>
                  <Button variant="outline" asChild>
                    <Link to={`/agendar?servico=${encodeURIComponent(service.title)}`} className="flex items-center gap-2">
                      Agendar
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border py-16">
          <div className="container mx-auto flex flex-wrap items-end justify-between gap-8">
            <div>
              <h2 className="font-display text-3xl font-medium uppercase tracking-[0.02em] text-foreground sm:text-4xl">
                Não achou o seu?
              </h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                Serviços personalizados combinamos na conversa — sem compromisso.
              </p>
            </div>
            <Button variant="hero" size="lg" asChild>
              <Link to="/contato">FALAR CONOSCO</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
