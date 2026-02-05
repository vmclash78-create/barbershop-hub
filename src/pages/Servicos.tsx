import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Scissors, CircleDot, Sparkles, Droplets, Brush, Clock, Calendar } from "lucide-react";

const services = [
  {
    icon: Scissors,
    title: "Corte Masculino",
    description: "Cortes modernos e clássicos executados com precisão. Inclui lavagem e finalização com produtos premium.",
    price: "R$ 45",
    duration: "30 min",
  },
  {
    icon: CircleDot,
    title: "Barba Completa",
    description: "Modelagem, aparagem e hidratação da barba com toalha quente e produtos especializados.",
    price: "R$ 35",
    duration: "25 min",
  },
  {
    icon: Sparkles,
    title: "Combo Completo",
    description: "Corte + Barba com desconto especial. O pacote mais pedido pelos nossos clientes.",
    price: "R$ 70",
    duration: "50 min",
    popular: true,
  },
  {
    icon: Droplets,
    title: "Hidratação Capilar",
    description: "Tratamento profundo para cabelos ressecados. Deixa os fios macios e brilhantes.",
    price: "R$ 40",
    duration: "20 min",
  },
  {
    icon: Brush,
    title: "Pigmentação de Barba",
    description: "Cobertura de falhas e fios brancos para uma barba mais uniforme e jovem.",
    price: "R$ 50",
    duration: "30 min",
  },
  {
    icon: Scissors,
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
        {/* Page Header */}
        <section className="py-16 bg-card/50">
          <div className="container mx-auto text-center">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-primary font-medium text-sm tracking-widest uppercase"
            >
              Nossos Serviços
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl mt-4 mb-4"
            >
              SERVIÇOS E PREÇOS
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground max-w-xl mx-auto"
            >
              Conheça todos os nossos serviços e escolha o ideal para você. 
              Qualidade premium com preços justos.
            </motion.p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`group relative glass rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 ${
                    service.popular ? "border-primary/50 ring-1 ring-primary/30" : ""
                  }`}
                >
                  {/* Popular badge */}
                  {service.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary rounded-full text-xs font-semibold text-primary-foreground">
                      MAIS POPULAR
                    </div>
                  )}

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="font-display text-2xl mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm mb-6">{service.description}</p>

                  {/* Price & Duration */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-display text-3xl text-gradient-purple">{service.price}</span>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm">
                      <Clock className="h-4 w-4" />
                      {service.duration}
                    </div>
                  </div>

                  {/* Book Button */}
                  <Button variant="outline" className="w-full" asChild>
                    <Link to={`/agendar?servico=${encodeURIComponent(service.title)}`}>
                      <Calendar className="h-4 w-4 mr-2" />
                      Agendar
                    </Link>
                  </Button>

                  {/* Hover glow effect */}
                  <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur-xl" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-card/50">
          <div className="container mx-auto text-center">
            <h2 className="font-display text-3xl sm:text-4xl mb-4">
              NÃO ENCONTROU O QUE PROCURA?
            </h2>
            <p className="text-muted-foreground mb-8">
              Entre em contato conosco para serviços personalizados
            </p>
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
