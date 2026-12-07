"use client";

import { useState } from "react";
import { Button } from "@heroui/react";

import ChangeEmailForm from "@/app/features/users/components/ChangeEmailForm";
import ChangePasswordForm from "@/app/features/users/components/ChangePasswordForm";
import DeleteAccountForm from "@/app/features/users/components/DeleteAccountForm";
import ProfileForm from "@/app/features/users/components/ProfileForm";
import ThemeSwitch from "@/app/features/users/components/ThemeSwitch";

export default function Page() {
    const [isDeletingAccount, setIsDeletingAccount] = useState(false);

    return (
        <>
            <div className="flex w-full max-w-3xl flex-col gap-12">
                <div className="flex flex-col gap-1">
                    <h1 className="page-title">Configuración</h1>
                    <p className="text-sm text-nx-muted">Administrá los datos de tu cuenta.</p>
                </div>

                <section className="flex flex-col gap-4 rounded-xl bg-nx-surface p-6 dark:border dark:border-nx-line">
                    <h2 className="text-lg font-semibold">Datos personales</h2>
                    <ProfileForm />
                </section>

                <section className="flex flex-col gap-4 rounded-xl bg-nx-surface p-6 dark:border dark:border-nx-line">
                    <div className="flex flex-col gap-1">
                        <h2 className="text-lg font-semibold">Email</h2>
                        <p className="text-sm text-nx-muted">
                            Te mandamos un link al email nuevo para confirmarlo. Si entrás con Google y no tenés contraseña, creá una con &quot;Olvidé mi contraseña&quot; en el login.
                        </p>
                    </div>
                    <ChangeEmailForm />
                </section>

                <section className="flex flex-col gap-4 rounded-xl bg-nx-surface p-6 dark:border dark:border-nx-line">
                    <div className="flex flex-col gap-1">
                        <h2 className="text-lg font-semibold">Contraseña</h2>
                        <p className="text-sm text-nx-muted">
                            Si entrás con Google y nunca creaste una, usá &quot;Olvidé mi contraseña&quot; en el login.
                        </p>
                    </div>
                    <ChangePasswordForm />
                </section>

                <section className="flex flex-col gap-4 rounded-xl bg-nx-surface p-6 dark:border dark:border-nx-line">
                    <div className="flex flex-col gap-1">
                        <h2 className="text-lg font-semibold">Apariencia</h2>
                        <p className="text-sm text-nx-muted">Se guarda en este navegador.</p>
                    </div>
                    <ThemeSwitch />
                </section>

                <section className="flex flex-col gap-3 rounded-xl border border-red-200 dark:border-red-900 bg-nx-surface p-6">
                    <h2 className="text-lg font-semibold text-red-700 dark:text-red-400">Eliminar cuenta</h2>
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
