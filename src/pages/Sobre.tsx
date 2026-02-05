import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Award, Users, Clock, Heart } from "lucide-react";

const stats = [
  { icon: Clock, value: "5+", label: "Anos de Experiência" },
  { icon: Users, value: "2000+", label: "Clientes Atendidos" },
  { icon: Award, value: "100%", label: "Satisfação" },
  { icon: Heart, value: "∞", label: "Dedicação" },
];

export default function Sobre() {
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
              Nossa História
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl mt-4"
            >
              SOBRE O BARBEIRO
            </motion.h1>
          </div>
        </section>

        {/* About Content */}
        <section className="py-16">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="relative"
              >
                <div className="aspect-[4/5] rounded-2xl glass overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-32 h-32 rounded-full bg-primary/20 mx-auto mb-4 flex items-center justify-center">
                        <span className="font-display text-5xl text-primary">JD</span>
                      </div>
                      <p className="text-muted-foreground">Foto do Barbeiro</p>
                    </div>
                  </div>
                </div>
                {/* Decorative element */}
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/20 rounded-2xl blur-2xl" />
              </motion.div>

              {/* Text */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="font-display text-4xl">
                  JOÃO DA SILVA
                  <span className="block text-2xl text-muted-foreground mt-1">Barbeiro Profissional</span>
                </h2>
                
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Com mais de 5 anos de experiência no mercado de barbearia, me dedico 
                    a proporcionar a melhor experiência para cada cliente que passa pela 
                    minha cadeira.
                  </p>
                  <p>
                    Formado em cursos especializados e sempre buscando as últimas tendências 
                    do mercado, ofereço cortes modernos e clássicos, barba impecável e um 
                    ambiente acolhedor para relaxar.
                  </p>
                  <p>
                    A BARBERSHOP nasceu do meu sonho de criar um espaço onde os homens 
                    pudessem cuidar da aparência com qualidade e conforto. Aqui, cada 
                    detalhe é pensado para você.
                  </p>
                </div>

                {/* Certifications */}
                <div className="pt-4">
                  <h3 className="font-display text-xl mb-3">CERTIFICAÇÕES</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-primary" />
                      Barbeiro Profissional - SENAC
                    </li>
                    <li className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-primary" />
                      Técnicas Avançadas de Corte
                    </li>
                    <li className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-primary" />
                      Especialização em Barba
                    </li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-card/50">
          <div className="container mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="font-display text-4xl text-gradient-purple mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16">
          <div className="container mx-auto text-center max-w-3xl">
            <h2 className="font-display text-4xl mb-8">NOSSOS VALORES</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass rounded-2xl p-6">
                <h3 className="font-display text-xl mb-2">QUALIDADE</h3>
                <p className="text-muted-foreground text-sm">
                  Utilizamos os melhores produtos e técnicas do mercado.
                </p>
              </div>
              <div className="glass rounded-2xl p-6">
                <h3 className="font-display text-xl mb-2">RESPEITO</h3>
                <p className="text-muted-foreground text-sm">
                  Cada cliente é único e tratado com atenção especial.
                </p>
              </div>
              <div className="glass rounded-2xl p-6">
                <h3 className="font-display text-xl mb-2">EXCELÊNCIA</h3>
                <p className="text-muted-foreground text-sm">
                  Buscamos a perfeição em cada detalhe do atendimento.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
