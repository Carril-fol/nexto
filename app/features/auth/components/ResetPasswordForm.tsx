"use client";

import Link from "next/link";
import { Button, Form } from "@heroui/react";

import { FormTextField } from "@/app/components/FormTextField";
import { useResetPasswordForm } from "@/app/features/auth/hooks/useResetPasswordForm";

export default function ResetPasswordForm() {
    const { form, onSubmit, done, badLink } = useResetPasswordForm();
    const { control, formState: { errors, isSubmitting } } = form;

    if (done) {
        return (
            <div role="status" className="flex flex-col items-start gap-3">
                <p className="alert-success">
                    Listo, cambiamos tu contraseña. Ya podés iniciar sesión con la nueva.
                </p>
                <Link href="/auth/login" className="nx-link text-sm">Ir a iniciar sesión</Link>
            </div>
        );
    }

    return (
        <Form onSubmit={onSubmit} className="flex w-full flex-col gap-5">
            {errors.root && (
                <div role="alert" className="alert-error flex flex-col items-start gap-1">
                    <p>{errors.root.message}</p>
                    {badLink && <Link href="/auth/forgot-password" className="nx-link">Pedir un link nuevo</Link>}
                </div>
            )}

            <FormTextField
                control={control}
                name="password"
                label="Contraseña nueva"
                type="password"
                autoComplete="new-password"
                hint="8 a 128 caracteres sin espacios, con mayúscula, minúscula, número y un carácter especial como - o !."
            />
            <FormTextField
                control={control}
                name="confirm_password"
                label="Confirmá la contraseña"
                type="password"
                autoComplete="new-password"
            />

            <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isPending={isSubmitting}
                className="btn-primary p-6 text-white transition-colors duration-200 ease-in-out"
            >
                {isSubmitting ? "Guardando…" : "Cambiar contraseña"}
            </Button>
        </Form>
    );
}
