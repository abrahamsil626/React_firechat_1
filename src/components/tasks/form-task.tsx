import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { useTaskActions } from "@/hooks/use-task-actions";
import { taskFormSchema, type TaskFormSchemaType } from "@/lib/zod";

const FormTask = () => {
  const { createTask } = useTaskActions();
  const [isPending, startTransition] = useTransition();

  const form = useForm<TaskFormSchemaType>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  function onSubmit(values: TaskFormSchemaType) {
    startTransition(async () => {
      try {
        await createTask(values);
        form.reset();
      } catch (error) {
        console.error("Error creating task:", error);
        toast.add({ title: "Failed to create task" });
      }
    });
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup className="gap-4">
        <Controller
          name="title"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="task-title">Título</FieldLabel>
              <Input
                {...field}
                id="task-title"
                placeholder="Ej. Preparar la presentación"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="description"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="task-description">Descripción</FieldLabel>
              <Input
                {...field}
                id="task-description"
                placeholder="Añade un detalle (opcional)"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button type="submit" disabled={isPending}>
          {isPending ? "Creando…" : "Agregar tarea"}
        </Button>
      </FieldGroup>
    </form>
  );
};

export default FormTask;
