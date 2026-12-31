import { findFriendSchema, type FindFriendSchemaType } from "@/lib/zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "../ui/toast";
import { useRoomActions } from "@/hooks/use-room-actions";

interface Props {
  handleClickRoomId: (id: string) => void;
}

const FormSearchFriend = ({ handleClickRoomId }: Props) => {
  const { findOrCreateRoom } = useRoomActions();
  const [isPending, startTransition] = useTransition();

  const form = useForm<FindFriendSchemaType>({
    resolver: zodResolver(findFriendSchema),
    defaultValues: { email: "" },
  });

  function onSubmit(values: FindFriendSchemaType) {
    startTransition(async () => {
      const res = await findOrCreateRoom(values.email);

      if (!res.success) {
        toast.add({
          title: "Error",
          description: res.message,
          type: "error",
        });
        return;
      }

      toast.add({ title: "Chat listo", description: res.message });
      handleClickRoomId(res.roomId);
    });
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup className="gap-2 sm:flex-row sm:items-end">
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="friend-email">Nuevo chat</FieldLabel>
              <Input
                {...field}
                id="friend-email"
                type="email"
                placeholder="Correo de tu amigo"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button type="submit" className="sm:mb-0.5" disabled={isPending}>
          {isPending ? "Buscando…" : "Buscar"}
        </Button>
      </FieldGroup>
    </form>
  );
};

export default FormSearchFriend;
