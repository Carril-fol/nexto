import Link from "next/link";
import { Button, Form } from "@heroui/react";
import { FormTextField } from "@/app/components/FormTextField";
import { useLoginForm } from "@/app/features/auth/hooks/useLoginForm";

export default function LoginForm() {
  const { form, onSubmit, unverifiedEmail, resend, onResend } = useLoginForm()
  const { control, formState: { errors, isSubmitting, isSubmitSuccessful } } = form;
  const isPending = isSubmitting || isSubmitSuccessful;

  return (
    <Form className="flex w-full flex-col gap-5" onSubmit={onSubmit}>
      {errors.root && (
        <div role="alert" className="alert-error flex flex-col items-start gap-2">
          <p>{errors.root.message}</p>
          {unverifiedEmail && resend.status !== "sent" && (
            <Button
              type="button"
              size="sm"
              isPending={resend.status === "sending"}
              onPress={onResend}
              className="btn-primary text-white"
            >
              {resend.status === "sending" ? "Enviando…" : "Reenviar mail de verificación"}
            </Button>
          )}
          {resend.status === "error" && <p>{resend.message}</p>}
        </div>
      )}
      {resend.status === "sent" && (
        <p role="status" className="alert-success">
          Listo, te mandamos un mail nuevo a <strong>{unverifiedEmail}</strong>. Revisá también la carpeta de spam.
        </p>
      )}

      <FormTextField control={control} name="email" label="Email" type="email" autoComplete="email" />

      <div className="flex flex-col gap-1.5">
        <FormTextField control={control} name="password" label="Contraseña" type="password" autoComplete="password" />
        <Link href="/auth/forgot-password" className="nx-link self-end text-[13px]">
          ¿Olvidaste tu contraseña?
        </Link>
      </div>

      <Button type="submit" variant="primary" size="lg" fullWidth isPending={isSubmitting} className="btn-primary p-6 transition-colors duration-200 ease-in-out">
        {isPending ? "Iniciando sesión…" : "Iniciar sesión"}
      </Button>
    </Form>
  );
}