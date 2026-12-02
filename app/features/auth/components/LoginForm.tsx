import { Button, Form } from "@heroui/react";
import { FormTextField } from "@/app/components/FormTextField";
import { useLoginForm } from "@/app/features/auth/hooks/useLoginForm";

export default function LoginForm() {
  const { form, onSubmit } = useLoginForm()
  const { control, formState: { errors, isSubmitting, isSubmitSuccessful } } = form;
  const isPending = isSubmitting || isSubmitSuccessful;

  return (
    <Form className="flex w-full flex-col gap-5" onSubmit={onSubmit}>
      {errors.root && (
        <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700">
          {errors.root.message}
        </p>
      )}

      <FormTextField control={control} name="email" label="Email" type="email" autoComplete="email" />

      <FormTextField control={control} name="password" label="Contraseña" type="password" autoComplete="password" />

      <Button type="submit" variant="primary" size="lg" fullWidth isPending={isSubmitting} className="rounded-md bg-violet-700 p-6 transition-colors duration-200 ease-in-out hover:bg-violet-800">
        {isPending ? "Iniciando sesión…" : "Iniciar sesión"}
      </Button>
    </Form>
  );
}