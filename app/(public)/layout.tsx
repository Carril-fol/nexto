import Footer from "@/app/components/Footer";

// Only public pages get the footer: inside the app, its links live in the user menu
export default function PublicLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            {children}
            <Footer />
        </>
    );
}
