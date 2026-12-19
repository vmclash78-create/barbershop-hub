import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle } from "lucide-react";

export function CTASection() {
  return (
    <section className="border-t border-border py-24">
      <div className="container mx-auto">
        <div className="relative border border-border bg-card px-6 py-14 sm:px-12">
          <span className="absolute left-0 top-0 h-full w-[3px] bg-primary" aria-hidden="true" />
          <div className="flex flex-wrap items-end justify-between gap-10">
            <div>
              <h2 className="font-display text-4xl font-medium uppercase leading-[1.02] tracking-[0.02em] text-foreground sm:text-5xl">
                Pronto para
                <br />
                <span className="text-primary">renovar o corte</span>?
              </h2>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                Escolha um horário livre na régua, pague no PIX ou no local
                e receba a confirmação no WhatsApp.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button variant="hero" size="xl" asChild>
                <Link to="/agendar" className="flex items-center gap-3">
                  Agendar agora
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <MessageCircle className="h-5 w-5" />
                  WHATSAPP
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
