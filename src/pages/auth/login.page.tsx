import { useAuthActions } from "@/hooks/use-auth-actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import CardFooterAuth from "@/components/card-footer-auth";

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { loginZodSchema, type LoginZodSchemaType } from "@/lib/zod";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { MessageCircle } from "lucide-react";


const Login = () => {

  const { login, loading } = useAuthActions();

  const form = useForm<LoginZodSchemaType>({
    resolver: zodResolver(loginZodSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: LoginZodSchemaType) {
    const result = await login(data);

    if (!result.success) {
      const message = result.error?.code === "auth/invalid-credential"
        || result.error?.code === "auth/invalid-login-credentials"
        ? "Email or password is incorrect."
        : "Could not sign in. Please try again.";

      form.setError("email", { type: "manual", message });
      form.setError("password", { type: "manual", message });
      toast.add({ title: message });
    }
  }

  return (
      <Card className="shadow-lg shadow-primary/5">
      <CardHeader>
        <span className="mb-3 flex size-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground"><MessageCircle aria-hidden="true" className="size-5" /></span>
        <CardTitle className="text-2xl">Iniciar sesión</CardTitle>
        <CardDescription>
        Entra a tu cuenta para continuar con tus conversaciones y tareas.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup className="gap-4">
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="login-email">Correo electrónico</FieldLabel>
                  <Input
                    {...field}
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    placeholder="tu@correo.com"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="login-password">Contraseña</FieldLabel>
                  <Input
                    {...field}
                    id="login-password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="Tu contraseña"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Entrando…" : "Iniciar sesión"}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooterAuth type="login" loading={loading} />
    </Card>
  );
}

export default Login
