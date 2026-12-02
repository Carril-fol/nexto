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
            <div role="status" className="flex flex-col items-start gap-3 text-sm text-gray-700">
                <p className="rounded-md border border-green-200 bg-green-50 px-3 py-2 text-[13px] text-green-700">
                    ¡Listo! Te mandamos un mail a <strong>{registeredEmail}</strong>. Abrí el link para verificar tu cuenta y después iniciá sesión.
                </p>
                <p className="text-gray-500">¿No te llegó? Revisá la carpeta de spam o pedí uno nuevo.</p>
                {resend.status === "sent" ? (
                    <p className="text-[13px] text-green-700">Te mandamos un mail nuevo.</p>
                ) : (
                    <Button
                        type="button"
                        size="sm"
                        isPending={resend.status === "sending"}
                        onPress={onResend}
                        className="rounded-md bg-violet-700 text-white hover:bg-violet-800"
                    >
                        {resend.status === "sending" ? "Enviando…" : "Reenviar mail de verificación"}
                    </Button>
                )}
                {resend.status === "error" && <p className="text-[13px] text-red-700">{resend.message}</p>}
                <Link href="/auth/login" className="font-medium text-violet-700 underline-offset-2 hover:underline">
                    Ir a iniciar sesión
                </Link>
            </div>
        );
    }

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
                className="mt-1 bg-violet-700 rounded-md text-white hover:bg-violet-800 transition duration-150 ease-out"
            >
                {isPending ? "Creando cuenta…" : "Crear cuenta"}
            </Button>
        </Form>
    );
}