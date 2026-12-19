import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Calendar, Clock, User, Phone, Scissors, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format, addDays, startOfWeek, isSameDay, isToday, isBefore } from "date-fns";
import { ptBR } from "date-fns/locale";

const services = [
  { id: "corte", name: "Corte Masculino", price: 45, duration: 30 },
  { id: "barba", name: "Barba Completa", price: 35, duration: 25 },
  { id: "combo", name: "Combo Completo", price: 70, duration: 50 },
  { id: "hidratacao", name: "Hidratação Capilar", price: 40, duration: 20 },
  { id: "pigmentacao", name: "Pigmentação de Barba", price: 50, duration: 30 },
  { id: "infantil", name: "Corte Infantil", price: 35, duration: 25 },
];

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
  "17:00", "17:30", "18:00", "18:30", "19:00", "19:30",
];

export default function Agendar() {
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [weekStart, setWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
  
  const [formData, setFormData] = useState({
    servico: "",
    data: null as Date | null,
    horario: "",
    nome: "",
    telefone: "",
    email: "",
  });

  useEffect(() => {
    const servicoParam = searchParams.get("servico");
    if (servicoParam) {
      const service = services.find(s => s.name === servicoParam);
      if (service) {
        setFormData(prev => ({ ...prev, servico: service.id }));
      }
    }
  }, [searchParams]);

  const selectedService = services.find(s => s.id === formData.servico);
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const handleSubmit = async () => {
    toast({
      title: "Agendamento realizado!",
      description: "Você receberá uma confirmação via WhatsApp em breve.",
    });
    setStep(4);
  };

  const canProceedStep1 = formData.servico;
  const canProceedStep2 = formData.data && formData.horario;
  const canProceedStep3 = formData.nome && formData.telefone;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        {/* Page Header */}
        <section className="border-b border-border py-10">
          <div className="container mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-4xl sm:text-5xl"
            >
              AGENDAR HORÁRIO
            </motion.h1>
          </div>
        </section>

        {/* Progress Steps */}
        <section className="py-8">
          <div className="container mx-auto max-w-3xl">
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`flex h-10 w-10 items-center justify-center border font-mono text-base tabular-nums transition-colors ${
                      step > s
                        ? "border-primary bg-primary text-primary-foreground"
                        : step === s
                        ? "border-primary text-primary [outline:1px_dashed_hsl(var(--primary))] [outline-offset:-5px]"
                        : "border-border bg-card text-muted-foreground"
                    }`}
                  >
                    {step > s ? <Check className="h-5 w-5" /> : s}
                  </div>
                  {s < 4 && (
                    <div
                      className={`mx-2 h-px w-12 sm:w-20 ${
                        step > s ? "bg-primary" : "bg-border"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-4 sm:gap-16 mt-2 text-xs sm:text-sm text-muted-foreground">
              <span>Serviço</span>
              <span>Data/Hora</span>
              <span>Dados</span>
              <span>Confirmação</span>
            </div>
          </div>
        </section>

        {/* Step Content */}
        <section className="py-8">
          <div className="container mx-auto max-w-3xl">
            {/* Step 1: Select Service */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <h2 className="font-display text-2xl mb-6">ESCOLHA O SERVIÇO</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => setFormData({ ...formData, servico: service.id })}
                      className={`glass p-4 text-left transition-colors ${
                        formData.servico === service.id
                          ? "border-primary [outline:1px_dashed_hsl(var(--primary))] [outline-offset:-5px]"
                          : "hover:border-foreground/40"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-medium">{service.name}</h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                            <Clock className="h-4 w-4" />
                            {service.duration} min
                          </div>
                        </div>
                        <span className="font-mono text-xl font-semibold tabular-nums text-foreground">
                          R$ {service.price}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
                
                <div className="flex justify-end pt-4">
                  <Button
                    variant="hero"
                    onClick={() => setStep(2)}
                    disabled={!canProceedStep1}
                  >
                    PRÓXIMO
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Select Date & Time */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="font-display text-2xl">ESCOLHA DATA E HORÁRIO</h2>
                
                {/* Calendar */}
                <div className="glass rounded-sm p-4">
                  <div className="flex items-center justify-between mb-4">
                    <button
                      onClick={() => setWeekStart(addDays(weekStart, -7))}
                      className="p-2 hover:bg-muted rounded-sm transition-colors"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <span className="font-display text-lg">
                      {format(weekStart, "MMMM yyyy", { locale: ptBR })}
                    </span>
                    <button
                      onClick={() => setWeekStart(addDays(weekStart, 7))}
                      className="p-2 hover:bg-muted rounded-sm transition-colors"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-7 gap-2">
                    {weekDays.map((day) => {
                      const isDisabled = isBefore(day, new Date()) && !isToday(day);
                      const isSunday = day.getDay() === 0;
                      const isSelected = formData.data && isSameDay(day, formData.data);
                      
                      return (
                        <button
                          key={day.toISOString()}
                          disabled={isDisabled || isSunday}
                          onClick={() => setFormData({ ...formData, data: day, horario: "" })}
                          className={`p-2 sm:p-3 rounded-sm text-center transition-all ${
                            isSelected
                              ? "bg-primary text-primary-foreground"
                              : isDisabled || isSunday
                              ? "opacity-30 cursor-not-allowed"
                              : "hover:bg-muted"
                          }`}
                        >
                          <div className="text-[11px] uppercase tracking-[0.12em] opacity-70">
                            {format(day, "EEE", { locale: ptBR })}
                          </div>
                          <div className="font-mono text-lg font-semibold tabular-nums">{format(day, "d")}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slots */}
                {formData.data && (
                  <div className="glass rounded-sm p-4">
                    <h3 className="font-display text-lg mb-4">
                      HORÁRIOS DISPONÍVEIS - {format(formData.data, "dd/MM", { locale: ptBR })}
                    </h3>
                    <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                      {timeSlots.map((time) => {
                        const selected = formData.horario === time;
                        return (
                          <button
                            key={time}
                            onClick={() => setFormData({ ...formData, horario: time })}
                            aria-pressed={selected}
                            className={`group flex flex-col items-center gap-2 border bg-background px-2 py-3 transition-colors ${
                              selected
                                ? "border-primary [outline:1px_dashed_hsl(var(--primary))] [outline-offset:-5px]"
                                : "border-border hover:border-foreground/50"
                            }`}
                          >
                            <span className="flex h-5 items-end gap-[5px]" aria-hidden="true">
                              {selected ? (
                                <>
                                  <span className="block w-[2px] h-5 bg-primary" />
                                  <span className="block w-[2px] h-5 bg-primary" />
                                </>
                              ) : (
                                <span className="block w-[2px] h-5 bg-foreground/50 transition-colors group-hover:bg-foreground/80" />
                              )}
                            </span>
                            <span className={`font-mono text-sm tabular-nums ${selected ? "font-bold text-primary" : "font-medium text-foreground"}`}>
                              {time}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
                
                <div className="flex justify-between pt-4">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    VOLTAR
                  </Button>
                  <Button
                    variant="hero"
                    onClick={() => setStep(3)}
                    disabled={!canProceedStep2}
                  >
                    PRÓXIMO
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Customer Info */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="font-display text-2xl">SEUS DADOS</h2>
                
                <div className="glass rounded-sm p-6 space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Nome Completo *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <Input
                        required
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                        placeholder="Seu nome"
                        className="pl-10 bg-muted border-border"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">WhatsApp *</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <Input
                        required
                        type="tel"
                        value={formData.telefone}
                        onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                        placeholder="(11) 99999-9999"
                        className="pl-10 bg-muted border-border"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Você receberá a confirmação neste número
                    </p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">E-mail (opcional)</label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="seu@email.com"
                      className="bg-muted border-border"
                    />
                  </div>
                </div>

                {/* Summary */}
                <div className="glass rounded-sm p-6">
                  <h3 className="font-display text-lg mb-4">RESUMO DO AGENDAMENTO</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Serviço:</span>
                      <span>{selectedService?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Data:</span>
                      <span>{formData.data && format(formData.data, "dd/MM/yyyy", { locale: ptBR })}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Horário:</span>
                      <span>{formData.horario}</span>
                    </div>
                    <div className="section-divider my-3" />
                    <div className="flex justify-between font-medium">
                      <span>Valor:</span>
                      <span className="font-mono text-xl font-semibold tabular-nums text-foreground">
                        R$ {selectedService?.price}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between pt-4">
                  <Button variant="outline" onClick={() => setStep(2)}>
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    VOLTAR
                  </Button>
                  <Button
                    variant="hero"
                    onClick={handleSubmit}
                    disabled={!canProceedStep3}
                  >
                    CONFIRMAR AGENDAMENTO
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 4: Confirmation */}
            {step === 4 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center border border-primary bg-primary/10 [outline:1px_dashed_hsl(var(--primary))] [outline-offset:-6px]">
                  <Check className="h-10 w-10 text-primary" />
                </div>
                
                <h2 className="font-display text-3xl">AGENDAMENTO CONFIRMADO!</h2>
                <p className="text-muted-foreground">
                  Você receberá uma confirmação via WhatsApp em breve.
                </p>

                <div className="glass rounded-sm p-6 text-left max-w-md mx-auto">
                  <h3 className="font-display text-lg mb-4 text-center">DETALHES</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Serviço:</span>
                      <span>{selectedService?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Data:</span>
                      <span>{formData.data && format(formData.data, "dd/MM/yyyy", { locale: ptBR })}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Horário:</span>
                      <span>{formData.horario}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Valor:</span>
                      <span className="font-mono text-lg font-semibold tabular-nums text-foreground">
                        R$ {selectedService?.price}
                      </span>
                    </div>
                  </div>
                </div>

                <Button variant="outline" onClick={() => window.location.href = "/"}>
                  VOLTAR AO INÍCIO
                </Button>
              </motion.div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
