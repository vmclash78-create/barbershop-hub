import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Scissors,
  Calendar,
  Users,
  DollarSign,
  Clock,
  TrendingUp,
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
  { label: "Agendamentos Hoje", value: "5", icon: Calendar, change: "+2" },
  { label: "Faturamento Hoje", value: "R$ 265", icon: DollarSign, change: "+15%" },
  { label: "Clientes Ativos", value: "48", icon: Users, change: "+5" },
  { label: "Taxa de Confirmação", value: "92%", icon: TrendingUp, change: "+3%" },
];

export default function AdminDashboard() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [weekStart, setWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-card border-r border-border p-4 hidden lg:block">
        <div className="flex items-center gap-2 mb-8">
          <Scissors className="h-6 w-6 text-primary" />
          <span className="font-display text-xl">BARBERSHOP</span>
        </div>

        <nav className="space-y-2">
          <Link
            to="/admin/dashboard"
            className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary/10 text-primary"
          >
            <Calendar className="h-5 w-5" />
            Agenda
          </Link>
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-muted w-full text-left">
            <Users className="h-5 w-5" />
            Clientes
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-muted w-full text-left">
            <DollarSign className="h-5 w-5" />
            Faturamento
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-muted w-full text-left">
            <Scissors className="h-5 w-5" />
            Serviços
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-muted w-full text-left">
            <Clock className="h-5 w-5" />
            Horários
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-muted w-full text-left">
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
            <button className="relative p-2 rounded-lg hover:bg-muted">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-xl p-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="font-display text-3xl mt-1">{stat.value}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
              </div>
              <p className="text-sm text-green-500 mt-2">{stat.change} vs ontem</p>
            </motion.div>
          ))}
        </div>

        {/* Calendar Row */}
        <div className="glass rounded-xl p-4 mb-8">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setWeekStart(addDays(weekStart, -7))}
              className="p-2 hover:bg-muted rounded-lg"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="font-display text-lg">
              {format(weekStart, "MMMM yyyy", { locale: ptBR })}
            </span>
            <button
              onClick={() => setWeekStart(addDays(weekStart, 7))}
              className="p-2 hover:bg-muted rounded-lg"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((day) => (
              <button
                key={day.toISOString()}
                onClick={() => setSelectedDate(day)}
                className={`p-3 rounded-lg text-center transition-all ${
                  format(day, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd")
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted"
                }`}
              >
                <div className="text-xs text-muted-foreground">
                  {format(day, "EEE", { locale: ptBR })}
                </div>
                <div className="font-display text-lg">{format(day, "d")}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Appointments */}
        <div className="glass rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl">
              AGENDAMENTOS - {format(selectedDate, "dd/MM/yyyy", { locale: ptBR })}
            </h2>
            <Button variant="outline" size="sm">
              + Novo Agendamento
            </Button>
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
                    <td className="py-3 px-4 font-display text-lg">{apt.horario}</td>
                    <td className="py-3 px-4">{apt.nome}</td>
                    <td className="py-3 px-4 text-muted-foreground">{apt.servico}</td>
                    <td className="py-3 px-4 font-medium">R$ {apt.valor}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          apt.pagamento === "pago"
                            ? "bg-green-500/20 text-green-500"
                            : apt.pagamento === "local"
                            ? "bg-blue-500/20 text-blue-500"
                            : "bg-yellow-500/20 text-yellow-500"
                        }`}
                      >
                        {apt.pagamento === "pago" ? "Pago" : apt.pagamento === "local" ? "No local" : "Pendente"}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          apt.status === "confirmado"
                            ? "bg-green-500/20 text-green-500"
                            : "bg-yellow-500/20 text-yellow-500"
                        }`}
                      >
                        {apt.status === "confirmado" ? "Confirmado" : "Pendente"}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        {apt.status === "pendente" && (
                          <button className="p-1.5 rounded-lg bg-green-500/20 text-green-500 hover:bg-green-500/30">
                            <Check className="h-4 w-4" />
                          </button>
                        )}
                        <button className="p-1.5 rounded-lg bg-red-500/20 text-red-500 hover:bg-red-500/30">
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
