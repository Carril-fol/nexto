"use client";

import Link from "next/link";
import { Button, Form } from "@heroui/react";
import { FormTextField } from "@/app/components/FormTextField";
import { useRegisterForm } from "../hooks/useRegisterForm";

export default function RegisterForm() {
    const { form, onSubmit, registeredEmail, resend, onResend } = useRegisterForm();
    const { control, formState: { errors, isSubmitting } } = form;
    const isPending = isSubmitting;

    if (registeredEmail) {
        return (
            <div role="status" className="flex flex-col items-start gap-3 text-sm text-nx-muted">
                <p className="alert-success">
                    ¡Listo! Te mandamos un mail a <strong>{registeredEmail}</strong>. Abrí el link para verificar tu cuenta y después iniciá sesión.
                </p>
                <p className="text-nx-muted">¿No te llegó? Revisá la carpeta de spam o pedí uno nuevo.</p>
                {resend.status === "sent" ? (
                    <p className="text-[13px] text-green-700 dark:text-green-400">Te mandamos un mail nuevo.</p>
                ) : (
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
                {resend.status === "error" && <p role="alert" className="text-[13px] text-red-700 dark:text-red-400">{resend.message}</p>}
                <Link href="/auth/login" className="nx-link">
                    Ir a iniciar sesión
                </Link>
            </div>
        );
    }

    return (
        <Form onSubmit={onSubmit} validationBehavior="aria" className="flex w-full flex-col gap-5">
            {errors.root && (
                <p role="alert" className="alert-error">
                    {errors.root.message}
                </p>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
                <FormTextField control={control} name="first_name" label="Nombre" autoComplete="given-name" />
                <FormTextField control={control} name="last_name" label="Apellido" autoComplete="family-name" />
            </div>

            <FormTextField control={control} name="email" label="Email" type="email" autoComplete="email" />
            <FormTextField
                control={control}
                name="password"
                label="Contraseña"
                type="password"
                autoComplete="new-password"
                hint="8 a 128 caracteres sin espacios, con mayúscula, minúscula, número y un carácter especial como - o !."
            />
            <FormTextField
                control={control}
                name="confirm_password"
                label="Confirma la contraseña"
                type="password"
                autoComplete="new-password"
            />

            <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isPending={isPending}
                className="btn-primary mt-1 text-white transition duration-150 ease-out"
            >
                {isPending ? "Creando cuenta…" : "Crear cuenta"}
            </Button>
        </Form>
    );
}