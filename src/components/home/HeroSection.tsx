import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Calendar, Star, Award } from "lucide-react";
import heroImage from "@/assets/hero-barbershop.jpg";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Interior da barbearia premium" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background" />
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" />

      <div className="container mx-auto relative z-10 pt-20">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-8"
          >
            <Star className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium">Barbearia Premium em São Paulo</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-wider mb-6"
          >
            ESTILO E{" "}
            <span className="text-gradient-purple">TRADIÇÃO</span>
            <br />
            EM CADA CORTE
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mb-10"
          >
            Experiência única em barbearia masculina. Cortes modernos, barba impecável 
            e ambiente exclusivo para você que valoriza qualidade.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <Button variant="hero" size="xl" asChild>
              <Link to="/agendar" className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                AGENDAR HORÁRIO
              </Link>
            </Button>
            <Button variant="outline" size="xl" asChild>
              <Link to="/servicos">VER SERVIÇOS</Link>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-3 gap-8 sm:gap-16"
          >
            <div className="text-center">
              <div className="font-display text-4xl sm:text-5xl text-gradient-purple">5+</div>
              <div className="text-sm text-muted-foreground mt-1">Anos de Experiência</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl sm:text-5xl text-gradient-gold">2K+</div>
              <div className="text-sm text-muted-foreground mt-1">Clientes Satisfeitos</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl sm:text-5xl text-gradient-purple">
                <Award className="h-10 sm:h-12 w-10 sm:w-12 mx-auto text-primary" />
              </div>
              <div className="text-sm text-muted-foreground mt-1">Qualidade Premium</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
