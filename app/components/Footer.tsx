import Link from "next/link";
import { cacheLife } from "next/cache";

import Logo from "@/app/components/Logo";

const REPOSITORY_URL = "https://github.com/Carril-fol/nexto";

type FooterLink = {
    label: string;
    href: string;
    external?: boolean;
};

const columns: { title: string; links: FooterLink[] }[] = [
    {
        title: "Producto",
        links: [
            { label: "Funciones", href: "#funciones" },
            { label: "Cómo empezar", href: "#empezar" },
        ],
    },
    {
        title: "Cuenta",
        links: [
            { label: "Crear cuenta", href: "/auth/register" },
            { label: "Iniciar sesión", href: "/auth/login" },
        ],
    },
    {
        title: "Proyecto",
        links: [
            { label: "Código en GitHub", href: REPOSITORY_URL, external: true },
            { label: "Licencia MIT", href: `${REPOSITORY_URL}/blob/main/LICENSE`, external: true },
        ],
    },
];

const linkClass ="rounded-sm text-sm text-nx-muted transition-colors hover:text-nx-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nx-text";

function FooterAnchor({ link }: { link: FooterLink }) {
    if (link.external) {
        return (
            <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} inline-flex items-center gap-1`}
            >
                {link.label}
                <span aria-hidden>↗</span>
                <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
        );
    }

    if (link.href.startsWith("#")) {
        return (
            <a href={link.href} className={linkClass}>
                {link.label}
            </a>
        );
    }

    return (
        <Link href={link.href} className={linkClass}>
            {link.label}
        </Link>
    );
}

export default async function Footer() {
    "use cache";
    cacheLife("days");

    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-nx-line bg-nx-surface">
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
                <div className="grid grid-cols-2 gap-10 py-12 md:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))]">
                    <div className="col-span-2 min-w-0 md:col-span-1">
                        <Link
                            href="/"
                            className="inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nx-text"
                        >
                            <Logo />
                        </Link>
                        <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-nx-muted">
                            Registrá cada postulación y seguí su estado hasta la
                            respuesta final.
                        </p>
                    </div>

                    {columns.map((column) => (
                        <nav key={column.title} aria-label={column.title}>
                            <p className="text-sm font-semibold text-nx-text">{column.title}</p>
                            <ul className="mt-3 flex flex-col gap-2">
                                {column.links.map((link) => (
                                    <li key={link.label}>
                                        <FooterAnchor link={link} />
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-nx-line py-6 text-sm text-nx-muted">
                    <p>© {year} Folco Carril</p>
                    <p>Hecho en Argentina.</p>
                </div>
            </div>
        </footer>
    );
}
