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

      toast.add({ title: "Success", description: res.message });
      handleClickRoomId(res.roomId);
    });
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
      <FieldGroup className="gap-2">
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="friend-email">Correo del amigo</FieldLabel>
              <Input
                {...field}
                id="friend-email"
                type="email"
                placeholder="friend@mail.com"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button type="submit" variant="outline" className="w-full" disabled={isPending}>
          {isPending ? "Buscando..." : "Buscar"}
        </Button>
      </FieldGroup>
    </form>
  );
};

export default FormSearchFriend;
