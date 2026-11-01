"use client";

import { Button, Form } from "@heroui/react";
import { FormTextField } from "@/app/components/FormTextField";
import { useRegisterForm } from "../hooks/useRegisterForm";

export default function RegisterForm() {
    const { form, onSubmit } = useRegisterForm();
    const { control, formState: { errors, isSubmitting, isSubmitSuccessful } } = form;
    const isPending = isSubmitting || isSubmitSuccessful;

    return (
        <Form onSubmit={onSubmit} validationBehavior="aria" className="flex w-full flex-col gap-5">
            {errors.root && (
                <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700">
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
                hint="Al menos 8 caracteres, con un carácter especial como - o !."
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
                className="mt-1 bg-black rounded-md text-white hover:bg-white hover:text-black border border-black hover:border-black transition duration-150 ease-out"
            >
                {isPending ? "Creando cuenta…" : "Crear cuenta"}
            </Button>
        </Form>
    );
}