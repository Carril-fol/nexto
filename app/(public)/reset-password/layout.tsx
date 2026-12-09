import type { Metadata } from "next";

// The page is a client component, so its title lives here
export const metadata: Metadata = { title: "Nueva contraseña" };

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
