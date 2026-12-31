import { Link } from "react-router";
import { ArrowLeft, CircleHelp } from "lucide-react";

const NotFound = () => (
  <main className="grid min-h-[70vh] place-items-center px-4 py-16">
    <div className="max-w-md text-center">
      <span className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground"><CircleHelp aria-hidden="true" className="size-7" /></span>
      <p className="text-sm font-semibold tracking-widest text-primary">ERROR 404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">No encontramos esa página</h1>
      <p className="mt-3 text-muted-foreground">Puede que el enlace haya cambiado o que la página ya no exista.</p>
      <Link to="/" className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-4xl bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><ArrowLeft aria-hidden="true" className="size-4" /> Volver al inicio</Link>
    </div>
  </main>
);

export default NotFound;
