import { useState } from "react";
import { NavLink } from "react-router";
import { LayoutDashboard, ListTodo, LogOut, Menu, MessageCircle, Sparkles, UserRound, X } from "lucide-react";
import { useAuthActions } from "@/hooks/use-auth-actions";
import { useUser } from "reactfire";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navPages = [
  { name: "Inicio", href: "/admin", icon: LayoutDashboard },
  { name: "Chat", href: "/admin/chat", icon: MessageCircle },
  { name: "Tareas", href: "/admin/tasks", icon: ListTodo },
  { name: "Perfil", href: "/admin/profile", icon: UserRound },
];

const Navbar = () => {
  const { logout } = useAuthActions();
  const { data: user } = useUser();
  const [menuOpen, setMenuOpen] = useState(false);
  const initial = (user?.displayName || user?.email || "U").charAt(0).toUpperCase();

  const links = (mobile = false) => navPages.map((page) => {
    const Icon = page.icon;
    return (
      <NavLink key={page.href} to={page.href} end onClick={() => mobile && setMenuOpen(false)} className={({ isActive }) => cn(
        "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
        isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}>
        <Icon aria-hidden="true" className="size-4" />{page.name}
      </NavLink>
    );
  });

  return (
    <header className="sticky top-0 z-40 border-b bg-card/95 shadow-sm backdrop-blur">
      <nav aria-label="Navegación principal" className="mx-auto flex min-h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <NavLink to="/admin" className="flex shrink-0 items-center gap-2.5 font-semibold tracking-tight" aria-label="Calma, ir al inicio">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Sparkles aria-hidden="true" className="size-5" /></span><span className="hidden sm:inline">Calma</span>
        </NavLink>
        <div className="hidden flex-1 items-center justify-center gap-1 md:flex">{links()}</div>
        <div className="ml-auto hidden items-center gap-3 md:flex">
          <span className="flex size-9 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground" aria-hidden="true">{initial}</span>
          <span className="max-w-40 truncate text-sm text-muted-foreground">{user?.displayName || user?.email}</span>
          <Button variant="ghost" size="sm" onClick={logout} className="text-muted-foreground"><LogOut aria-hidden="true" /> Salir</Button>
        </div>
        <Button className="ml-auto md:hidden" variant="outline" size="icon" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </nav>
      {menuOpen && <div className="border-t bg-card px-4 py-3 md:hidden"><div className="mx-auto max-w-7xl space-y-1">{links(true)}
        <div className="mt-3 flex items-center justify-between border-t pt-3"><div className="flex min-w-0 items-center gap-2.5"><span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground" aria-hidden="true">{initial}</span><span className="truncate text-sm text-muted-foreground">{user?.displayName || user?.email}</span></div><Button variant="ghost" size="sm" onClick={logout}><LogOut aria-hidden="true" /> Salir</Button></div>
      </div></div>}
    </header>
  );
};

export default Navbar;
