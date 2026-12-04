"use client";

import { useState } from "react";
import { Button } from "@heroui/react";

import ChangePasswordForm from "@/app/features/users/components/ChangePasswordForm";
import DeleteAccountForm from "@/app/features/users/components/DeleteAccountForm";
import ProfileForm from "@/app/features/users/components/ProfileForm";

export default function Page() {
    const [isDeletingAccount, setIsDeletingAccount] = useState(false);

    return (
        <>
            <div className="flex w-full max-w-3xl flex-col gap-12">
                <div className="flex flex-col gap-1">
                    <h1 className="page-title">Configuración</h1>
                    <p className="text-sm text-nx-muted">Administrá los datos de tu cuenta.</p>
                </div>

                <section className="flex flex-col gap-4 rounded-xl bg-white p-6">
                    <h2 className="text-lg font-semibold">Datos personales</h2>
                    <ProfileForm />
                </section>

                <section className="flex flex-col gap-4 rounded-xl bg-white p-6">
                    <div className="flex flex-col gap-1">
                        <h2 className="text-lg font-semibold">Contraseña</h2>
                        <p className="text-sm text-nx-muted">
                            Si entrás con Google y nunca creaste una, usá &quot;Olvidé mi contraseña&quot; en el login.
                        </p>
                    </div>
                    <ChangePasswordForm />
                </section>

                <section className="flex flex-col gap-3 rounded-xl border border-red-200 bg-white p-6">
                    <h2 className="text-lg font-semibold text-red-700">Eliminar cuenta</h2>
                    <p className="text-sm text-nx-muted">
                        Se borran tu cuenta, tus postulaciones y tus curriculums. No se puede deshacer.
                    </p>
                    <Button onPress={() => setIsDeletingAccount(true)} className="btn-danger self-start">
                        Eliminar cuenta
                    </Button>
                </section>
            </div>

            {isDeletingAccount && <DeleteAccountForm onClose={() => setIsDeletingAccount(false)} />}
        </>
    );
}
