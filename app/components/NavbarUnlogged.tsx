import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@heroui/react';
import Logo from '@/app/components/Logo';

type NavItem = {
    label: string,
    link: string
}

const navItems: NavItem[] = [
    { label: "Inicio", link: "/" },
    { label: "Proyecto", link: "/project" },
    { label: "Servicios", link: "/services" },
    { label: "Contacto", link: "/contact" },
]

function renderNavItem(items: NavItem[], className: string) {
    return (
        items.map((item) => (
            <Link key={item.link} href={item.link} className={className}>
                {item.label}
            </Link>
        ))
    )
}


export default function NavbarUnlogged() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white text-gray-800 shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* Sección del Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="flex items-center">
                            <Logo />
                        </Link>
                    </div>

                    {/* Enlaces de navegación para Escritorio */}
                    <div className="hidden md:flex space-x-8">
                        {renderNavItem(navItems, "text-black font-bold transition delay-100 ease-in-out hover:text-gray-600")}
                    </div>

                    {/* Botón de Acción Principal (Escritorio) */}
                    <div className="hidden md:flex items-center gap-4">
                        <Link href="/auth/login">
                            <Button className="w-full bg-transparent border border-violet-800 hover:bg-violet-800 text-violet-800 hover:text-white px-4 py-2 rounded-md cursor-pointer transition-colors">
                                Iniciar Sesión
                            </Button>
                        </Link>
                        <Link href="/auth/register">
                            <Button className="bg-violet-700 text-white px-4 py-2 rounded-md cursor-pointer transition-colors hover:bg-violet-800">
                                Registrarse
                            </Button>
                        </Link>
                    </div>


                    {/* Botón de Menú Móvil (Hamburguesa) */}
                    <div className="md:hidden flex items-center ">

                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-black hover:bg-gray-100"
                            aria-controls="mobile-menu"
                            aria-expanded={isOpen}
                        >
                            <span className="sr-only">Abrir menú principal</span>
                            {/* Icono de hamburguesa si está cerrado, o X si está abierto */}
                            {!isOpen ? (
                                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                                </svg>
                            ) : (
                                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Menú Desplegable Móvil */}
            <div className={`${isOpen ? 'block' : 'hidden'} md:hidden bg-white border-t border-gray-100`} id="mobile-menu">
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-center">
                    {renderNavItem(navItems, "block px-3 py-2 rounded-md text-base font-medium text-black hover:bg-gray-100")}

                    <div className="flex flex-col gap-2 px-3 pt-4 pb-2">
                        <Link href="/auth/login">
                            <Button className="w-full bg-transparent border border-violet-800 hover:bg-violet-800 text-violet-800 hover:text-white px-4 py-2 rounded-md cursor-pointer transition-colors">
                                Iniciar Sesión
                            </Button>
                        </Link>
                        <Link href="/auth/register">
                            <Button className="w-full bg-violet-700 text-white px-4 py-2 rounded-md cursor-pointer transition-colors hover:bg-violet-800">
                                Registrarse
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
