"use client";

import { Button, Form } from "@heroui/react";

import { FormTextField } from "@/app/components/FormTextField";
import { useForgotPasswordForm } from "@/app/features/auth/hooks/useForgotPasswordForm";

export default function ForgotPasswordForm() {
    const { form, onSubmit, sentTo } = useForgotPasswordForm();
    const { control, formState: { errors, isSubmitting } } = form;

    if (sentTo) {
        return (
            <p role="status" className="alert-success">
                Si hay una cuenta con <strong>{sentTo}</strong>, te mandamos un mail con un link para crear una contraseña nueva. Revisá también la carpeta de spam.
            </p>
        );
    }

    return (
        <Form onSubmit={onSubmit} className="flex w-full flex-col gap-5">
            {errors.root && (
                <p role="alert" className="alert-error">
                    {errors.root.message}
                </p>
            )}

            <FormTextField control={control} name="email" label="Email" type="email" autoComplete="email" />

            <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isPending={isSubmitting}
                className="btn-primary p-6 text-white transition-colors duration-200 ease-in-out"
            >
                {isSubmitting ? "Enviando…" : "Enviar link"}
            </Button>
        </Form>
    );
}
