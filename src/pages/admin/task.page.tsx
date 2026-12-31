import FormTask from "@/components/tasks/form-task";
import ListTask from "@/components/tasks/list.task";
import { Suspense } from "react";
import { ListTodo } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const TaskPage = () => {


  return (
    <div className="space-y-7">
      <header className="space-y-2"><p className="text-sm font-medium text-primary">Organización</p><h1 className="text-3xl font-semibold tracking-tight">Mis tareas</h1><p className="text-muted-foreground">Un paso a la vez. Añade lo que quieres completar.</p></header>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.4fr)]">
        <Card><CardHeader><CardTitle>Nueva tarea</CardTitle><CardDescription>Agrega un pendiente a tu lista.</CardDescription></CardHeader><CardContent><FormTask /></CardContent></Card>
        <Card><CardHeader><div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground"><ListTodo aria-hidden="true" className="size-5" /></span><div><CardTitle>Tu lista</CardTitle><CardDescription>Revisa tu progreso y actualiza tus tareas.</CardDescription></div></div></CardHeader><CardContent><Suspense fallback={<p className="py-8 text-center text-sm text-muted-foreground">Cargando tareas…</p>}><ListTask /></Suspense></CardContent></Card>
      </div>
    </div>
  );
}

export default TaskPage
