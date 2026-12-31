import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { messageZodSchema, type MessageZodSchemaType } from "@/lib/zod";
import { toast } from "../ui/toast";

interface Props {
  sendMessage: (text: string) => Promise<void>;
}

const FormChat = ({ sendMessage }: Props) => {
  const [isPending, startTransition] = useTransition();

  const form = useForm<MessageZodSchemaType>({
    resolver: zodResolver(messageZodSchema),
    defaultValues: { text: "" },
  });

  function onSubmit(values: MessageZodSchemaType) {
    startTransition(async () => {
      try {
        await sendMessage(values.text);
        form.reset();
      } catch (error) {
        console.error(error);
        toast.add({
          title: "No se pudo enviar el mensaje",
          description: "Inténtalo de nuevo en un momento.",
          type: "error",
        });
      }
    });
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup className="gap-2 sm:flex-row sm:items-end">
        <Controller
          name="text"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <Input
                {...field}
                id="message-text"
                placeholder="Escribe un mensaje…"
                autoComplete="off"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />

        <Button type="submit" disabled={isPending || !form.watch("text").trim()}>
          {isPending ? "Enviando…" : "Enviar"}
        </Button>
      </FieldGroup>
    </form>
  );
};

export default FormChat;
