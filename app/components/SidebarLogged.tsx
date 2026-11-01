"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Button, Dropdown, Label } from '@heroui/react';
import { Briefcase, FileText, ClipboardList } from 'lucide-react';

function UserMenuItems() {
    return (
        <Dropdown.Popover>
            <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)}>
                <Dropdown.Item id="new-file" textValue="New file">
                    <Label>Settings</Label>
                </Dropdown.Item>
                <Dropdown.Item id="delete-file" textValue="Delete file" variant="danger">
                    <Label>Logout</Label>
                </Dropdown.Item>
            </Dropdown.Menu>
        </Dropdown.Popover>
    );
}

export default function SidebarLogged() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Botón hamburguesa (Móvil) */}
            <div className="md:hidden flex items-center h-16 px-4 bg-white shadow-lg sticky top-0 z-50">
                <Button
                    aria-label="Abrir menú principal"
                    className="bg-transparent text-black p-2 rounded-md min-w-0"
                    onPress={() => setIsOpen(true)}
                >
                    <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    </svg>
                </Button>
                <Link href="/" className="ml-4 text-xl font-bold tracking-wider text-black">
                    nexto.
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
                    fixed md:sticky top-0 left-0 h-screen w-64 bg-white text-gray-800 shadow-lg z-50
                    flex flex-col justify-between
                    transform transition-transform duration-200 ease-in-out
                    ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
                `}
            >
                <div>
                    {/* Logo */}
                    <div className="flex items-center h-16 px-6 border-b border-gray-100">
                        <Link href="/" className="text-xl font-bold tracking-wider text-black">
                            nexto.
                        </Link>
                    </div>

                    {/* Acá podés agregar los links de navegación del sidebar */}
                    <nav className="flex flex-col gap-1 px-3 py-4">
                        <Link
                            href="/dashboard"
                            className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100"
                        >
                            <Briefcase className="h-5 w-5 text-gray-500" />
                            Postulaciones
                        </Link>
                        <Link
                            href="/dashboard"
                            className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100"
                        >
                            <FileText className="h-5 w-5 text-gray-500" />
                            Curriculums
                        </Link>
                        <Link
                            href="/dashboard"
                            className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100"
                        >
                            <ClipboardList className="h-5 w-5 text-gray-500" />
                            Postulaciones
                        </Link>
                    </nav>
                </div>

                {/* Menú de usuario (abajo del sidebar) */}
                <div className="px-3 py-4 border-t border-gray-100">
                    <Dropdown>
                        <Button aria-label="Menú de usuario" className="w-full bg-transparent text-black border border-black rounded-md">
                            Nombre de usuario
                        </Button>
                        <UserMenuItems />
                    </Dropdown>
                </div>
            </aside>
        </>
    );
}