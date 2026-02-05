import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Scissors, CircleDot, Sparkles, Clock } from "lucide-react";

const services = [
  {
    icon: Scissors,
    title: "Corte Masculino",
    description: "Cortes modernos e clássicos com técnicas atualizadas",
    price: "R$ 45",
    duration: "30 min",
  },
  {
    icon: CircleDot,
    title: "Barba Completa",
    description: "Modelagem, aparagem e hidratação da barba",
    price: "R$ 35",
    duration: "25 min",
  },
  {
    icon: Sparkles,
    title: "Combo Completo",
    description: "Corte + Barba com desconto especial",
    price: "R$ 70",
    duration: "50 min",
  },
];

export function ServicesPreview() {
  return (
    <section className="py-20 bg-card/50">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary font-medium text-sm tracking-widest uppercase"
          >
            Nossos Serviços
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl mt-4"
          >
            O QUE OFERECEMOS
          </motion.h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative glass rounded-2xl p-6 hover:border-primary/50 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="h-7 w-7 text-primary" />
              </div>

              {/* Content */}
              <h3 className="font-display text-2xl mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{service.description}</p>

              {/* Price & Duration */}
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl text-gradient-purple">{service.price}</span>
                <div className="flex items-center gap-1 text-muted-foreground text-sm">
                  <Clock className="h-4 w-4" />
                  {service.duration}
                </div>
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur-xl" />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="outline" size="lg" asChild>
            <Link to="/servicos">Ver Todos os Serviços</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
