import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import type { User } from "firebase/auth";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useProfileActions } from "@/hooks/use-profile-actions";
import { profileFormSchema, type ProfileFormSchemaType } from "@/lib/zod";
import { toast } from "../ui/toast";

interface Props {
  user: User;
}

const FormProfile = ({ user }: Props) => {
  const { loading, updateUserProfile } = useProfileActions();

  const form = useForm<ProfileFormSchemaType>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      displayName: user.displayName ?? "",
      photoURL: user.photoURL ?? "",
    },
  });

  const onSubmit = async (data: ProfileFormSchemaType) => {
    const result = await updateUserProfile(data);

    if (!result.success) {
      //console.error("Error updating profile:", result.error);
      if (!result.success) {
        console.error("Error updating profile:", result.error);
        toast.add({
          title: "Error updating profile",
          description: result.error?.message ?? "Please try again.",
        });
        return;
      }
      return;
    }

    //console.log("Profile updated successfully");
    toast.add({ title: "Profile updated successfully" });
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup className="gap-4">
        <Controller
          control={form.control}
          name="displayName"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="profile-display-name">Nombre visible</FieldLabel>
              <Input
                {...field}
                id="profile-display-name"
                autoComplete="name"
                placeholder="Tu nombre"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="photoURL"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="profile-photo-url">URL de foto</FieldLabel>
              <Input
                {...field}
                id="profile-photo-url"
                type="url"
                autoComplete="url"
                placeholder="https://example.com/photo.jpg"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button type="submit" disabled={loading}>
          {loading ? "Guardando…" : "Guardar cambios"}
        </Button>
      </FieldGroup>
    </form>
  );
};

export default FormProfile;
