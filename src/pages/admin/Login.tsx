import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Lock, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminLogin() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // TODO: Implement real authentication with Supabase
    // For now, simulate login
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Login realizado!",
      description: "Bem-vindo ao painel administrativo.",
    });
    
    navigate("/admin/dashboard");
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="glass rounded-sm p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="mx-auto mb-5 flex h-10 items-end justify-center gap-[4px]" aria-hidden="true">
              <span className="block w-[3px] h-3 bg-[hsl(var(--violet))]" />
              <span className="block w-[3px] h-5 bg-[hsl(var(--cyan-line))]" />
              <span className="block w-[3px] h-8 bg-[hsl(var(--sodium))]" />
              <span className="block w-[3px] h-8 bg-[hsl(var(--sodium))]/60" />
              <span className="block w-[3px] h-4 bg-[hsl(var(--red-line))]" />
            </div>
            <h1 className="font-display text-3xl font-medium tracking-[0.28em]">BARBERSHOP</h1>
            <p className="text-muted-foreground text-sm mt-2">Painel administrativo</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">E-mail</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  required
                  type="email"
                  value={credentials.email}
                  onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                  placeholder="admin@barbershop.com"
                  className="pl-10 bg-muted border-border"
                />
              </div>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  required
                  type="password"
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  placeholder="••••••••"
                  className="pl-10 bg-muted border-border"
                />
              </div>
            </div>

            <Button type="submit" variant="hero" className="w-full" disabled={isLoading}>
              {isLoading ? "ENTRANDO..." : "ENTRAR"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <a href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              ← Voltar ao site
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
