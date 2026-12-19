import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Silva",
    role: "Cliente há 2 anos",
    content: "Melhor barbearia da região! Atendimento impecável e o ambiente é muito agradável. Recomendo demais!",
    rating: 5,
  },
  {
    name: "Rafael Santos",
    role: "Cliente há 1 ano",
    content: "Sempre saio satisfeito. O barbeiro entende exatamente o que eu quero e o resultado é sempre perfeito.",
    rating: 5,
  },
  {
    name: "Bruno Costa",
    role: "Cliente há 3 anos",
    content: "Qualidade premium e preço justo. O sistema de agendamento online facilita muito a vida. Top!",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="border-t border-border py-24">
      <div className="container mx-auto">
        <h2 className="mb-14 font-display text-4xl font-medium uppercase leading-[1.02] tracking-[0.02em] text-foreground sm:text-5xl">
          Quem sentou
          <br />
          na cadeira<span className="text-primary">.</span>
        </h2>

        <div className="grid gap-px border border-border bg-border md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.name} className="flex flex-col bg-card p-7">
              <div className="flex gap-1" aria-label={`${testimonial.rating} de 5 estrelas`}>
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-foreground/90">
                “{testimonial.content}”
              </blockquote>
              <figcaption className="mt-7 border-t border-border pt-4">
                <span className="block font-medium text-foreground">{testimonial.name}</span>
                <span className="mt-0.5 block font-mono text-[11px] tracking-[0.14em] text-muted-foreground">
                  {testimonial.role.toUpperCase()}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
