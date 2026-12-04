"use client";

import { Button, Form } from "@heroui/react";

import { FormTextField } from "@/app/components/FormTextField";
import { useChangePasswordForm } from "@/app/features/users/hooks/useChangePasswordForm";

export default function ChangePasswordForm() {
    const { form, onSubmit } = useChangePasswordForm();
    const { control, formState: { errors, isSubmitting, isSubmitSuccessful, isDirty } } = form;

    return (
        <Form onSubmit={onSubmit} className="flex w-full flex-col gap-5">
            {errors.root && (
                <p role="alert" className="alert-error">
                    {errors.root.message}
                </p>
            )}
            {isSubmitSuccessful && !isDirty && !errors.root && (
                <p role="status" className="alert-success">
                    Cambiamos tu contraseña.
                </p>
            )}

            <FormTextField
                control={control}
                name="current_password"
                label="Contraseña actual"
                type="password"
                autoComplete="current-password"
            />
            <div className="grid gap-5 sm:grid-cols-2">
                <FormTextField
                    control={control}
                    name="new_password"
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
            </div>

            <Button
                type="submit"
                isPending={isSubmitting}
                isDisabled={!isDirty}
                className="btn-primary self-start text-white"
            >
                {isSubmitting ? "Guardando…" : "Cambiar contraseña"}
            </Button>
        </Form>
    );
}
