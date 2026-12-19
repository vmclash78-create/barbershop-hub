import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Início", href: "/" },
  { name: "Serviços", href: "/servicos" },
  { name: "Galeria", href: "/galeria" },
  { name: "Sobre", href: "/sobre" },
  { name: "Contato", href: "/contato" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background">
      <nav className="container mx-auto flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-6 items-end gap-[3px]" aria-hidden="true">
            <span className="w-[2px] h-2 bg-foreground/40" />
            <span className="w-[2px] h-3.5 bg-foreground/70" />
            <span className="w-[3px] h-5 bg-primary" />
            <span className="w-[3px] h-5 bg-primary/60" />
            <span className="w-[2px] h-3 bg-foreground/50" />
          </span>
          <span className="font-display text-2xl font-medium tracking-[0.28em] text-foreground">
            BARBERSHOP
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navigation.map((item) => {
            const active = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "flex items-center gap-2 text-[13px] font-medium tracking-[0.18em] uppercase transition-colors",
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn("w-[2px] transition-all", active ? "h-4 bg-primary" : "h-2 bg-foreground/25")}
                />
                {item.name}
              </Link>
            );
          })}
          <Button variant="hero" size="lg" asChild>
            <Link to="/agendar">AGENDAR HORÁRIO</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-card"
          >
            <div className="container mx-auto py-4 flex flex-col gap-1">
              {navigation.map((item) => {
                const active = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-2 py-3 text-sm font-medium tracking-[0.18em] uppercase",
                      active ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    <span aria-hidden="true" className={cn("w-[2px]", active ? "h-4 bg-primary" : "h-2 bg-foreground/25")} />
                    {item.name}
                  </Link>
                );
              })}
              <Button variant="hero" size="lg" asChild className="w-full mt-3">
                <Link to="/agendar" onClick={() => setMobileMenuOpen(false)}>
                  AGENDAR HORÁRIO
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
