import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Calendar, MessageCircle } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-3xl" />
      
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 sm:p-12 text-center border border-primary/30"
        >
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mb-4">
            PRONTO PARA UM<br />
            <span className="text-gradient-purple">NOVO VISUAL?</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
            Agende seu horário agora mesmo e tenha uma experiência única em barbearia premium.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl" asChild>
              <Link to="/agendar" className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                AGENDAR AGORA
              </Link>
            </Button>
            <Button variant="glass" size="xl" asChild>
              <a 
                href="https://wa.me/5511999999999" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <MessageCircle className="h-5 w-5" />
                FALAR NO WHATSAPP
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
