import { Link } from "react-router";
import { ArrowRight, Check, MessageCircle, Sparkles } from "lucide-react";

const HomePage = () => (
  <main className="relative isolate flex min-h-screen flex-col overflow-hidden bg-background">
    <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-48 -z-10 size-[34rem] rounded-full bg-primary/10 blur-3xl" />
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
      <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight"><span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Sparkles aria-hidden="true" className="size-5" /></span>Calma</Link>
      <div className="flex items-center gap-2"><Link to="/auth/login" className="inline-flex h-8 items-center rounded-4xl px-3 text-sm font-medium transition-colors hover:bg-muted">Iniciar sesión</Link><Link to="/auth/register" className="inline-flex h-8 items-center rounded-4xl bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80">Crear cuenta</Link></div>
    </header>
    <section className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-20">
      <div className="max-w-2xl space-y-7">
        <span className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-sm text-muted-foreground"><Sparkles aria-hidden="true" className="size-4 text-primary" /> Un espacio para conversar y avanzar</span>
        <div className="space-y-5"><h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Menos ruido.<br /><span className="text-primary">Más claridad</span> para tu día.</h1><p className="max-w-xl text-lg leading-relaxed text-muted-foreground">Conecta con tus personas, organiza tus pendientes y encuentra tu ritmo en un solo lugar.</p></div>
        <div className="flex flex-col gap-3 sm:flex-row"><Link to="/auth/register" className="inline-flex h-11 items-center justify-center gap-2 rounded-4xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80">Empezar ahora <ArrowRight aria-hidden="true" className="size-4" /></Link><Link to="/auth/login" className="inline-flex h-11 items-center justify-center rounded-4xl border bg-card px-5 text-sm font-medium transition-colors hover:bg-muted">Ya tengo una cuenta</Link></div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground"><li className="flex items-center gap-1.5"><Check aria-hidden="true" className="size-4 text-primary" /> Chat sencillo</li><li className="flex items-center gap-1.5"><Check aria-hidden="true" className="size-4 text-primary" /> Tareas a tu ritmo</li><li className="flex items-center gap-1.5"><Check aria-hidden="true" className="size-4 text-primary" /> Tu perfil, a tu manera</li></ul>
      </div>
      <div className="relative mx-auto w-full max-w-lg"><div aria-hidden="true" className="absolute -inset-4 rounded-[2rem] bg-primary/5 blur-xl" /><div className="relative rounded-3xl border bg-card p-4 shadow-xl shadow-primary/5 sm:p-6">
        <div className="mb-5 flex items-center justify-between border-b pb-4"><div><p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Tu espacio</p><p className="mt-1 font-semibold">Un día más ligero</p></div><span className="flex size-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground"><Sparkles aria-hidden="true" className="size-5" /></span></div>
        <div className="space-y-3"><div className="rounded-2xl rounded-bl-md border bg-background p-4"><p className="text-sm">¿Conversamos un momento?</p><span className="mt-2 block text-xs text-muted-foreground">María · hace un momento</span></div><div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-primary p-4 text-primary-foreground"><p className="text-sm">Claro, aquí estoy 🙂</p><span className="mt-2 block text-xs text-primary-foreground/70">Tú · ahora</span></div></div>
        <div className="mt-5 flex items-center gap-3 rounded-xl border bg-background px-4 py-3 text-sm text-muted-foreground"><MessageCircle aria-hidden="true" className="size-4" /> Un mensaje a la vez</div>
      </div></div>
    </section>
    <footer className="px-4 py-5 text-center text-xs text-muted-foreground">Calma · Conversaciones y tareas en equilibrio</footer>
  </main>
);

export default HomePage;
