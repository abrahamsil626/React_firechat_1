import CardFooterAuth from "@/components/card-footer-auth";
import { useAuthActions } from "@/hooks/use-auth-actions";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { registerZodSchema, type RegisterZodSchemaType } from "@/lib/zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";

const RegisterPage = () => {
  const { register, loading} = useAuthActions();

  const form = useForm<RegisterZodSchemaType>({
    resolver: zodResolver(registerZodSchema),
    defaultValues: {
      displayName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: RegisterZodSchemaType) => {
    const response = await register(values);
    if (response.error) {
      toast.add({ title: "Problema al crear la cuenta" });
      //console.log(response.error.code);
      if (response.error.code === "auth/email-already-in-use") {
        form.setError("email", {
          type: "manual",
          message: "Email is already in use.",
        });
      } else {
        //console.error("Registration error:", response.error);
        toast.add({title: "Registration error"});
      }
    } else {
      // Handle successful registration, e.g., redirect or show a success message
      toast.add({ title: "Registration successful" });
      //console.log("Registration successful", values);
    }
  };

  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle>Register</CardTitle>
        <CardDescription>Create a new account</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup className="gap-4">
            <Controller
              name="displayName"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="register-displayName">Display Name</FieldLabel>
                  <Input {...field} id="register-displayName" aria-invalid={fieldState.invalid} placeholder="Enter your display name" />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="register-email">Email</FieldLabel>
                  <Input {...field} id="register-email" type="email" aria-invalid={fieldState.invalid} placeholder="Enter your email" />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="register-password">Password</FieldLabel>
                  <Input {...field} id="register-password" type="password" aria-invalid={fieldState.invalid} placeholder="Enter your password" />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name="confirmPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="register-confirmPassword">Confirm Password</FieldLabel>
                  <Input {...field} id="register-confirmPassword" type="password" aria-invalid={fieldState.invalid} placeholder="Confirm your password" />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Button type="submit" className="w-full" disabled={loading}>
              Register
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooterAuth
        type="register"
        loading={loading}
      />
    </Card>
  );
};
export default RegisterPage;
