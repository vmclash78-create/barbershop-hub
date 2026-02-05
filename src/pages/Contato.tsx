import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Send, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contato() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    mensagem: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Mensagem enviada!",
      description: "Entraremos em contato em breve.",
    });
    
    setFormData({ nome: "", email: "", telefone: "", mensagem: "" });
    setIsSubmitting(false);
  };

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
              Fale Conosco
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl mt-4 mb-4"
            >
              CONTATO
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground max-w-xl mx-auto"
            >
              Tem alguma dúvida ou sugestão? Entre em contato conosco!
            </motion.p>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-16">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="font-display text-3xl mb-8">INFORMAÇÕES</h2>
                
                <div className="glass rounded-2xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl mb-1">Telefone</h3>
                      <a href="tel:+5511999999999" className="text-muted-foreground hover:text-primary transition-colors">
                        (11) 99999-9999
                      </a>
                    </div>
                  </div>
                </div>

                <div className="glass rounded-2xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl mb-1">E-mail</h3>
                      <a href="mailto:contato@barbershop.com" className="text-muted-foreground hover:text-primary transition-colors">
                        contato@barbershop.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="glass rounded-2xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl mb-1">Endereço</h3>
                      <p className="text-muted-foreground">
                        Rua Exemplo, 123 - Centro<br />
                        São Paulo - SP, 01310-100
                      </p>
                    </div>
                  </div>
                </div>

                <Button variant="gold" size="lg" className="w-full" asChild>
                  <a 
                    href="https://wa.me/5511999999999" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <MessageCircle className="h-5 w-5" />
                    CHAMAR NO WHATSAPP
                  </a>
                </Button>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="glass rounded-2xl p-8">
                  <h2 className="font-display text-3xl mb-6">ENVIE UMA MENSAGEM</h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Nome *</label>
                      <Input
                        required
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                        placeholder="Seu nome"
                        className="bg-muted border-border"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium mb-2 block">E-mail *</label>
                      <Input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="seu@email.com"
                        className="bg-muted border-border"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium mb-2 block">Telefone</label>
                      <Input
                        type="tel"
                        value={formData.telefone}
                        onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                        placeholder="(11) 99999-9999"
                        className="bg-muted border-border"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium mb-2 block">Mensagem *</label>
                      <Textarea
                        required
                        value={formData.mensagem}
                        onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                        placeholder="Escreva sua mensagem..."
                        rows={4}
                        className="bg-muted border-border resize-none"
                      />
                    </div>

                    <Button type="submit" variant="hero" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        "ENVIANDO..."
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          ENVIAR MENSAGEM
                        </>
                      )}
                    </Button>
                  </form>

                  {/* LGPD Notice */}
                  <p className="text-xs text-muted-foreground mt-4">
                    Ao enviar este formulário, você concorda com nossa{" "}
                    <a href="/privacidade" className="text-primary hover:underline">
                      Política de Privacidade
                    </a>
                    . Seus dados serão utilizados apenas para responder sua mensagem, 
                    conforme a LGPD (Lei Geral de Proteção de Dados).
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
