"use client";

import { Button, Form } from "@heroui/react";

import { FormTextField } from "@/app/components/FormTextField";
import { useChangeEmailForm } from "@/app/features/users/hooks/useChangeEmailForm";

export default function ChangeEmailForm() {
    const { form, onSubmit, sentTo } = useChangeEmailForm();
    const { control, formState: { errors, isSubmitting, isDirty } } = form;

    return (
        <Form onSubmit={onSubmit} className="flex w-full flex-col gap-5">
            {errors.root && (
                <p role="alert" className="alert-error">
                    {errors.root.message}
                </p>
            )}
            {sentTo && !isDirty && !errors.root && (
                <p role="status" className="alert-success">
                    Te mandamos un link a {sentTo}. Tu email cambia cuando lo abras (vence en 1 hora).
                </p>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
                <FormTextField control={control} name="new_email" label="Email nuevo" type="email" autoComplete="email" />
                <FormTextField
                    control={control}
                    name="current_password"
                    label="Contraseña actual"
                    type="password"
                    autoComplete="current-password"
                />
            </div>

            <Button
                type="submit"
                isPending={isSubmitting}
                isDisabled={!isDirty}
                className="btn-primary self-start text-white"
            >
                {isSubmitting ? "Enviando…" : "Cambiar email"}
            </Button>
        </Form>
    );
}
