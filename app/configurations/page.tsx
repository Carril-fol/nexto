"use client";

import { useState } from "react";
import { Button } from "@heroui/react";

import SidebarLogged from "@/app/components/SidebarLogged";
import DeleteAccountForm from "@/app/features/users/components/DeleteAccountForm";
import ProfileForm from "@/app/features/users/components/ProfileForm";

export default function Page() {
    const [isDeletingAccount, setIsDeletingAccount] = useState(false);

    return (
        <div className="min-h-screen bg-nx-bg text-nx-text antialiased md:flex">
            <SidebarLogged />
            <main className="flex-1">
                <section className="flex flex-col justify-start items-start px-8 py-8">
                    <div className="flex w-full max-w-3xl flex-col gap-8">
                        <div className="flex flex-col gap-1">
                            <h1 className="text-4xl font-semibold tracking-tight">Configuración</h1>
                            <p className="text-sm text-nx-muted">Administrá los datos de tu cuenta.</p>
                        </div>

                        <section className="flex flex-col gap-4 rounded-xl bg-white p-6">
                            <h2 className="text-lg font-semibold">Datos personales</h2>
                            <ProfileForm />
                        </section>

                        <section className="flex flex-col gap-3 rounded-xl border border-red-200 bg-white p-6">
                            <h2 className="text-lg font-semibold text-red-700">Eliminar cuenta</h2>
                            <p className="text-sm text-nx-muted">
                                Se borran tu cuenta, tus postulaciones y tus curriculums. No se puede deshacer.
                            </p>
                            <Button onPress={() => setIsDeletingAccount(true)} className="self-start rounded-md bg-red-600 text-white">
                                Eliminar cuenta
                            </Button>
                        </section>
                    </div>
                </section>
            </main>

            {isDeletingAccount && <DeleteAccountForm onClose={() => setIsDeletingAccount(false)} />}
        </div>
    );
}
