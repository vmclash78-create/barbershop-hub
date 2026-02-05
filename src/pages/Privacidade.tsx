import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";

export default function Privacidade() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <section className="py-16 bg-card/50">
          <div className="container mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-5xl sm:text-6xl"
            >
              POLÍTICA DE PRIVACIDADE
            </motion.h1>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto max-w-3xl">
            <div className="glass rounded-2xl p-8 space-y-6 text-muted-foreground leading-relaxed">
              <div>
                <h2 className="font-display text-2xl text-foreground mb-4">1. COLETA DE DADOS</h2>
                <p>
                  A BARBERSHOP coleta informações pessoais como nome, telefone e e-mail 
                  exclusivamente para fins de agendamento e comunicação sobre nossos serviços.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl text-foreground mb-4">2. USO DOS DADOS</h2>
                <p>
                  Utilizamos seus dados para: confirmar agendamentos, enviar lembretes via 
                  WhatsApp, melhorar nossos serviços e comunicar promoções (apenas com seu 
                  consentimento).
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl text-foreground mb-4">3. COMPARTILHAMENTO</h2>
                <p>
                  Não compartilhamos seus dados pessoais com terceiros, exceto quando 
                  necessário para processamento de pagamentos ou exigido por lei.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl text-foreground mb-4">4. SEGURANÇA</h2>
                <p>
                  Adotamos medidas de segurança para proteger suas informações contra 
                  acesso não autorizado, alteração ou destruição.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl text-foreground mb-4">5. SEUS DIREITOS (LGPD)</h2>
                <p>
                  Conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você tem 
                  direito a: acessar seus dados, corrigir informações incorretas, solicitar 
                  exclusão dos seus dados e revogar consentimentos.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl text-foreground mb-4">6. CONTATO</h2>
                <p>
                  Para exercer seus direitos ou esclarecer dúvidas sobre esta política, 
                  entre em contato pelo e-mail: contato@barbershop.com
                </p>
              </div>

              <div className="pt-4 text-sm">
                <p>Última atualização: Janeiro de 2024</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
