"use client";

import { Button, Form } from "@heroui/react";

import { FormTextField } from "@/app/components/FormTextField";
import { useProfileForm } from "@/app/features/users/hooks/useProfileForm";

export default function ProfileForm() {
    const { form, onSubmit, email, loading, loadError } = useProfileForm();
    const { control, formState: { errors, isSubmitting, isSubmitSuccessful, isDirty } } = form;

    if (loadError) return <p role="alert" className="text-sm text-red-700">{loadError}</p>;
    if (loading) return <p className="text-sm text-nx-muted">Cargando tus datos…</p>;

    return (
        <Form onSubmit={onSubmit} className="flex w-full flex-col gap-5">
            {errors.root && (
                <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-[13px] text-red-700">
                    {errors.root.message}
                </p>
            )}
            {isSubmitSuccessful && !isDirty && !errors.root && (
                <p role="status" className="rounded-md border border-green-200 bg-green-50 px-3 py-2 text-[13px] text-green-700">
                    Guardamos tus datos.
                </p>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
                <FormTextField control={control} name="first_name" label="Nombre" autoComplete="given-name" />
                <FormTextField control={control} name="last_name" label="Apellido" autoComplete="family-name" />
            </div>

            <div className="flex flex-col gap-1.5">
                <span className="text-[13px] font-medium text-gray-900">Email</span>
                <p className="text-sm text-nx-muted">{email}</p>
            </div>

            <Button
                type="submit"
                isPending={isSubmitting}
                isDisabled={!isDirty}
                className="self-start rounded-md bg-violet-700 text-white hover:bg-violet-800"
            >
                {isSubmitting ? "Guardando…" : "Guardar cambios"}
            </Button>
        </Form>
    );
}
