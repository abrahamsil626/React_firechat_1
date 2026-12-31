import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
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
          title: "Error",
          description: "The message could not be sent",
          type: "error",
        });
      }
    });
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup className="gap-2">
        <Controller
          name="text"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="message-text">Mensaje</FieldLabel>
              <Input
                {...field}
                id="message-text"
                placeholder="Escribe un mensaje"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />

        <Button type="submit" disabled={isPending}>
          {isPending ? "Enviando..." : "Enviar"}
        </Button>
      </FieldGroup>
    </form>
  );
};

export default FormChat;