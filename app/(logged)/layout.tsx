import SidebarLogged from "@/app/components/SidebarLogged";

// Shell for every page behind the session (the proxy guards these URLs, the API guards the data)
export default function LoggedLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-nx-bg text-nx-text antialiased md:flex">
            <SidebarLogged />
            <main className="flex-1 px-6 py-12 lg:px-16">
                <div className="mx-auto w-full max-w-[1400px]">{children}</div>
            </main>
        </div>
    );
}
