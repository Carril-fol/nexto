"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Dropdown, Label } from '@heroui/react';
import { BarChart3, Briefcase, CalendarClock, FileText, Settings } from 'lucide-react';
import Logo from '@/app/components/Logo';
import { REPOSITORY_URL } from '@/app/lib/project';
import { useLogout } from '@/app/features/auth/hooks/useLogout';
import { displayName, initials, useMe } from '@/app/features/users/hooks/useMe';

function UserMenuItems() {
    const router = useRouter();
    const { onLogout } = useLogout();
    return (
        <Dropdown.Popover>
            <Dropdown.Menu
                onAction={(key) => {
                    if (key === "configurations") router.push("/configurations");
                    if (key === "logout") onLogout();
                }}
            >
                <Dropdown.Item id="configurations" textValue="Configuración">
                    <Label>Configuración</Label>
                </Dropdown.Item>
                {/* Same project links as the public footer, which the app doesn't show */}
                <Dropdown.Item id="repository" textValue="Código en GitHub" href={REPOSITORY_URL} target="_blank" rel="noopener noreferrer">
                    <Label>Código en GitHub <span aria-hidden>↗</span><span className="sr-only">(se abre en una pestaña nueva)</span></Label>
                </Dropdown.Item>
                <Dropdown.Item id="license" textValue="Licencia MIT" href={`${REPOSITORY_URL}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer">
                    <Label>Licencia MIT <span aria-hidden>↗</span><span className="sr-only">(se abre en una pestaña nueva)</span></Label>
                </Dropdown.Item>
                <Dropdown.Item id="logout" textValue="Cerrar sesión" variant="danger">
                    <Label>Cerrar sesión</Label>
                </Dropdown.Item>
            </Dropdown.Menu>
        </Dropdown.Popover>
    );
}

export default function SidebarLogged() {
    const [isOpen, setIsOpen] = useState(false);
    const { data: me } = useMe();

    return (
        <>
            {/* Botón hamburguesa (Móvil) */}
            <div className="md:hidden flex items-center h-16 px-4 bg-nx-surface shadow-lg sticky top-0 z-50 dark:border-b dark:border-nx-line">
                <Button
                    aria-label="Abrir menú principal"
                    aria-expanded={isOpen}
                    className="bg-transparent text-nx-text p-2 rounded-md min-w-0"
                    onPress={() => setIsOpen(true)}
                >
                    <svg aria-hidden className="block h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    </svg>
                </Button>
                <Link href="/dashboard" className="ml-4">
                    <Logo />
                </Link>
            </div>

            {/* Overlay (Móvil) */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/30 z-40 md:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    fixed md:sticky top-0 left-0 h-screen w-64 bg-nx-surface text-nx-text shadow-lg z-50 dark:border-r dark:border-nx-line
                    flex flex-col justify-between
                    transform transition-transform duration-200 ease-in-out
                    ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
                `}
            >
                <div>
                    {/* Logo */}
                    <div className="flex items-center h-16 px-6 border-b border-nx-line">
                        <Link href="/dashboard">
                            <Logo />
                        </Link>
                    </div>

                    {/* Acá podés agregar los links de navegación del sidebar */}
                    <nav className="flex flex-col gap-1 px-3 py-4">
                        <Link
                            href="/dashboard"
                            className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-nx-hover"
                        >
                            <Briefcase className="h-5 w-5 text-nx-muted" />
                            Postulaciones
                        </Link>
                        <Link
                            href="/dashboard/curriculums"
                            className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-nx-hover"
                        >
                            <FileText className="h-5 w-5 text-nx-muted" />
                            Curriculums
                        </Link>
                        <Link
                            href="/dashboard/interviews"
                            className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-nx-hover"
                        >
                            <CalendarClock className="h-5 w-5 text-nx-muted" />
                            Entrevistas
                        </Link>
                        <Link
                            href="/dashboard/stats"
                            className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-nx-hover"
                        >
                            <BarChart3 className="h-5 w-5 text-nx-muted" />
                            Estadísticas
                        </Link>
                    </nav>
                </div>

                {/* Menú de usuario (abajo del sidebar) */}
                <div className="px-3 py-4 border-t border-nx-line">
                    <Dropdown>
                        <Button
                            aria-label="Menú de usuario"
                            className="h-auto w-full justify-start gap-3 rounded-xl border border-nx-line bg-nx-surface p-3 text-left text-nx-text hover:bg-nx-hover"
                        >
                            <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full bg-nx-text text-sm font-medium text-nx-surface">
                                {me ? initials(me) : ""}
                            </span>
                            <span className="flex min-w-0 flex-1 flex-col">
                                <span className="truncate font-semibold">{me ? displayName(me) : "Mi cuenta"}</span>
                                <span className="text-xs text-nx-muted">Mi cuenta</span>
                            </span>
                            <Settings aria-hidden className="size-4 shrink-0 text-nx-muted" />
                        </Button>
                        <UserMenuItems />
                    </Dropdown>
                </div>
            </aside>
        </>
    );
}