import { useUser } from "reactfire";
import { ArrowRight, ListTodo, MessageCircle, UserRound } from "lucide-react";
import { Link } from "react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Dashboard = () => {
  const { data: user } = useUser();
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-medium text-primary">Tu espacio personal</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Hola, {user?.displayName || "qué bueno verte"} 👋</h1>
        <p className="max-w-2xl text-muted-foreground">Organiza tus tareas y mantén tus conversaciones a mano.</p>
      </header>
      <Card className="overflow-hidden border-0 bg-primary text-primary-foreground shadow-sm">
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="space-y-2"><p className="text-sm font-medium text-primary-foreground/75">Sesión activa</p><h2 className="text-xl font-semibold">{user?.email || "Tu cuenta"}</h2><p className="max-w-lg text-sm text-primary-foreground/75">Tu espacio está listo. Elige una sección para continuar.</p></div>
          <span className="flex size-14 items-center justify-center rounded-2xl bg-primary-foreground/15"><MessageCircle aria-hidden="true" className="size-7" /></span>
        </CardContent>
      </Card>
      <section aria-labelledby="quick-links-title" className="space-y-4">
        <div><h2 id="quick-links-title" className="text-xl font-semibold tracking-tight">Accesos rápidos</h2><p className="text-sm text-muted-foreground">Continúa donde lo necesites.</p></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Conversaciones", description: "Habla con tus contactos y sigue tus chats.", href: "/admin/chat", icon: MessageCircle },
            { title: "Tareas", description: "Crea, revisa y completa tus pendientes.", href: "/admin/tasks", icon: ListTodo },
            { title: "Tu perfil", description: "Actualiza tu nombre y foto de perfil.", href: "/admin/profile", icon: UserRound },
          ].map(({ title, description, href, icon: Icon }) => <Link key={href} to={href} className="group rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <Card className="h-full transition-colors group-hover:border-primary/30 group-hover:bg-accent/40"><CardHeader><span className="mb-2 flex size-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground"><Icon aria-hidden="true" className="size-5" /></span><CardTitle>{title}</CardTitle><CardDescription>{description}</CardDescription></CardHeader><CardContent><span className="inline-flex items-center gap-1 text-sm font-medium text-primary">Abrir <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" /></span></CardContent></Card>
          </Link>)}
        </div>
      </section>
    </div>
  );
}

export default Dashboard
