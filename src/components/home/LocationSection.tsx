import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const hours = [
  { day: "Segunda à sexta", time: "09:00 — 20:00" },
  { day: "Sábado", time: "09:00 — 18:00" },
  { day: "Domingo", time: "Fechado" },
];

export function LocationSection() {
  return (
    <section className="border-t border-border py-24">
      <div className="container mx-auto">
        <h2 className="mb-14 font-display text-4xl font-medium uppercase leading-[1.02] tracking-[0.02em] text-foreground sm:text-5xl">
          Onde estamos<span className="text-primary">.</span>
        </h2>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="h-[380px] overflow-hidden border border-border lg:h-auto">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1976587089396!2d-46.65825032399728!3d-23.56141396119898!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1708890447489!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa — localização da barbearia"
              className="grayscale contrast-125"
            />
          </div>

          <div>
            <div className="flex items-start gap-5 border-t border-border py-6">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div>
                <h3 className="font-display text-xl font-medium uppercase tracking-[0.06em]">Endereço</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                  Rua Exemplo, 123 — Centro
                  <br />
                  São Paulo · SP · 01310-100
                </p>
                <Button variant="link" className="mt-2 p-0" asChild>
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <Navigation className="h-4 w-4" />
                    Como chegar
                  </a>
                </Button>
              </div>
            </div>

            <div className="flex items-start gap-5 border-t border-border py-6">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div>
                <h3 className="font-display text-xl font-medium uppercase tracking-[0.06em]">Telefone</h3>
                <a href="tel:+5511999999999" className="mt-2 block font-mono text-[15px] tabular-nums text-muted-foreground transition-colors hover:text-foreground">
                  (11) 99999-9999
                </a>
              </div>
            </div>

            <div className="flex items-start gap-5 border-y border-border py-6">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div className="flex-1">
                <h3 className="font-display text-xl font-medium uppercase tracking-[0.06em]">Horário de funcionamento</h3>
                <div className="mt-3 space-y-2.5">
                  {hours.map((item) => (
                    <div key={item.day} className="flex items-baseline justify-between gap-4 text-sm">
                      <span className="text-muted-foreground">{item.day}</span>
                      <span className="flex-1 border-b border-dotted border-border" aria-hidden="true" />
                      <span className={`font-mono tabular-nums ${item.time === "Fechado" ? "text-muted-foreground" : "text-foreground"}`}>
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
