import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Scissors,
  Calendar,
  Users,
  DollarSign,
  Clock,
  Bell,
  Settings,
  LogOut,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { format, addDays, startOfWeek } from "date-fns";
import { ptBR } from "date-fns/locale";

// Mock data
const mockAppointments = [
  { id: 1, nome: "Carlos Silva", servico: "Corte Masculino", horario: "09:00", status: "confirmado", pagamento: "pago", valor: 45 },
  { id: 2, nome: "Rafael Santos", servico: "Combo Completo", horario: "10:00", status: "pendente", pagamento: "pendente", valor: 70 },
  { id: 3, nome: "Bruno Costa", servico: "Barba Completa", horario: "11:30", status: "confirmado", pagamento: "local", valor: 35 },
  { id: 4, nome: "Lucas Oliveira", servico: "Corte Masculino", horario: "14:00", status: "pendente", pagamento: "pendente", valor: 45 },
  { id: 5, nome: "Pedro Almeida", servico: "Combo Completo", horario: "15:30", status: "confirmado", pagamento: "pago", valor: 70 },
];

const stats = [
  { label: "Agendamentos hoje", value: "5", change: "+2 vs ontem", line: "bg-[hsl(var(--cyan-line))]" },
  { label: "Faturamento hoje", value: "R$ 265", change: "+15% vs ontem", line: "bg-[hsl(var(--green-line))]" },
  { label: "Clientes ativos", value: "48", change: "+5 vs ontem", line: "bg-[hsl(var(--violet))]" },
  { label: "Taxa de confirmação", value: "92%", change: "+3% vs ontem", line: "bg-[hsl(var(--sodium))]" },
];

function appointmentLeft(horario: string) {
  const [h, m] = horario.split(":").map(Number);
  const minutes = h * 60 + m;
  const pct = ((minutes - 9 * 60) / (17 * 60 - 9 * 60)) * 100;
  return Math.min(97, Math.max(3, pct));
}

export default function AdminDashboard() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [weekStart, setWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-card border-r border-border p-4 hidden lg:block">
        <div className="mb-8 flex items-center gap-3">
          <span className="flex h-5 items-end gap-[3px]" aria-hidden="true">
            <span className="w-[2px] h-2 bg-foreground/40" />
            <span className="w-[2px] h-3.5 bg-foreground/70" />
            <span className="w-[3px] h-5 bg-primary" />
            <span className="w-[3px] h-5 bg-primary/60" />
            <span className="w-[2px] h-3 bg-foreground/50" />
          </span>
          <span className="font-display text-xl font-medium tracking-[0.24em]">BARBERSHOP</span>
        </div>

        <nav className="space-y-2">
          <Link
            to="/admin/dashboard"
            className="relative flex items-center gap-3 border border-border bg-secondary px-4 py-3 text-foreground [outline:1px_dashed_hsl(var(--primary))] [outline-offset:-5px]"
          >
            <Calendar className="h-5 w-5 text-primary" />
            Agenda
          </Link>
          <button className="flex items-center gap-3 px-4 py-3 rounded-sm text-muted-foreground hover:bg-muted w-full text-left">
            <Users className="h-5 w-5" />
            Clientes
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-sm text-muted-foreground hover:bg-muted w-full text-left">
            <DollarSign className="h-5 w-5" />
            Faturamento
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-sm text-muted-foreground hover:bg-muted w-full text-left">
            <Scissors className="h-5 w-5" />
            Serviços
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-sm text-muted-foreground hover:bg-muted w-full text-left">
            <Clock className="h-5 w-5" />
            Horários
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-sm text-muted-foreground hover:bg-muted w-full text-left">
            <Settings className="h-5 w-5" />
            Configurações
          </button>
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <Button variant="ghost" className="w-full justify-start text-muted-foreground" asChild>
            <Link to="/">
              <LogOut className="h-5 w-5 mr-3" />
              Sair
            </Link>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 p-4 lg:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl">PAINEL ADMINISTRATIVO</h1>
            <p className="text-muted-foreground">Bem-vindo de volta!</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-sm hover:bg-muted">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 block h-2 w-2 bg-primary" />
            </button>
          </div>
        </div>

        {/* Stats — plates registered on hairline ticks, figures in mono */}
        <div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-card p-5">
              <p className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                <span className={`block h-3.5 w-[2px] ${stat.line}`} aria-hidden="true" />
                {stat.label}
              </p>
              <p className="mt-3 font-mono text-3xl font-semibold tabular-nums text-foreground">{stat.value}</p>
              <p className="mt-2 font-mono text-xs tabular-nums text-muted-foreground">{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Calendar Row */}
        <div className="glass rounded-sm p-4 mb-8">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setWeekStart(addDays(weekStart, -7))}
              className="p-2 hover:bg-muted rounded-sm"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="font-display text-lg">
              {format(weekStart, "MMMM yyyy", { locale: ptBR })}
            </span>
            <button
              onClick={() => setWeekStart(addDays(weekStart, 7))}
              className="p-2 hover:bg-muted rounded-sm"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((day) => (
              <button
                key={day.toISOString()}
                onClick={() => setSelectedDate(day)}
                className={`p-3 rounded-sm text-center transition-all ${
                  format(day, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd")
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted"
                }`}
              >
                <div className="text-[11px] uppercase tracking-[0.12em] opacity-70">
                  {format(day, "EEE", { locale: ptBR })}
                </div>
                <div className="font-mono text-lg font-semibold tabular-nums">{format(day, "d")}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Appointments */}
        <div className="glass rounded-sm p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl">
              AGENDAMENTOS - {format(selectedDate, "dd/MM/yyyy", { locale: ptBR })}
            </h2>
            <Button variant="outline" size="sm">
              + Novo Agendamento
            </Button>
          </div>

          {/* The barber's day on the rail: bone tick = confirmed, doubled sodium = pending */}
          <div className="mb-8 border-b border-border pb-2">
            <div className="mb-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              <span>O dia — 09:00 às 17:00</span>
              <span className="hidden sm:inline">duplo sódio = pendente</span>
            </div>
            <div className="relative h-20" role="img" aria-label="Régua do dia com os agendamentos marcados pelos horários. Pendentes em linha dupla amarela.">
              <div className="absolute inset-x-0 bottom-7 h-px bg-foreground/30" aria-hidden="true" />
              {mockAppointments.map((apt) => (
                <div
                  key={apt.id}
                  className="absolute bottom-7 flex -translate-x-1/2 flex-col items-center"
                  style={{ left: `${appointmentLeft(apt.horario)}%` }}
                >
                  {apt.status === "pendente" ? (
                    <span className="flex gap-[4px]" aria-hidden="true">
                      <span className="block h-8 w-[3px] bg-primary" />
                      <span className="block h-8 w-[3px] bg-primary" />
                    </span>
                  ) : (
                    <span className="block h-8 w-[2px] bg-foreground/80" aria-hidden="true" />
                  )}
                  <span
                    className={`absolute top-full mt-2 font-mono text-[10px] tabular-nums ${
                      apt.status === "pendente" ? "font-bold text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {apt.horario}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Horário</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Cliente</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Serviço</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Valor</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Pagamento</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Ações</th>
                </tr>
              </thead>
              <tbody>
                {mockAppointments.map((apt) => (
                  <tr key={apt.id} className="border-b border-border/50 hover:bg-muted/50">
                    <td className="py-3 px-4 font-mono text-base font-semibold tabular-nums">{apt.horario}</td>
                    <td className="py-3 px-4">{apt.nome}</td>
                    <td className="py-3 px-4 text-muted-foreground">{apt.servico}</td>
                    <td className="py-3 px-4 font-mono font-medium tabular-nums">R$ {apt.valor}</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-2 border border-border px-2 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-foreground">
                        <span
                          aria-hidden="true"
                          className={`block w-[2px] h-3 ${
                            apt.pagamento === "pago"
                              ? "bg-[hsl(var(--green-line))]"
                              : apt.pagamento === "local"
                              ? "bg-foreground/40"
                              : "bg-primary"
                          }`}
                        />
                        {apt.pagamento === "pago" ? "Pago" : apt.pagamento === "local" ? "No local" : "Pendente"}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-2 border border-border px-2 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-foreground">
                        {apt.status === "confirmado" ? (
                          <span aria-hidden="true" className="block w-[2px] h-3 bg-[hsl(var(--green-line))]" />
                        ) : (
                          <span aria-hidden="true" className="flex gap-[3px]">
                            <span className="block w-[2px] h-3 bg-primary" />
                            <span className="block w-[2px] h-3 bg-primary" />
                          </span>
                        )}
                        {apt.status === "confirmado" ? "Confirmado" : "Pendente"}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        {apt.status === "pendente" && (
                          <button className="border border-border p-1.5 text-foreground transition-colors hover:border-[hsl(var(--green-line))] hover:text-[hsl(var(--green-line))]" aria-label="Confirmar agendamento">
                            <Check className="h-4 w-4" />
                          </button>
                        )}
                        <button className="border border-border p-1.5 text-foreground transition-colors hover:border-[hsl(var(--red-line))] hover:text-[hsl(var(--red-line))]" aria-label="Cancelar agendamento">
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
