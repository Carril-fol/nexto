import "./globals.css";
import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";

import Providers from "@/app/providers";
import Footer from "@/app/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Each route's layout sets its title; "%s" is replaced by it
  title: { default: "nexto", template: "%s · nexto" },
  description: "Seguí tus postulaciones, entrevistas y currículums en un solo lugar.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      // next-themes sets the theme class before React hydrates
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-nx-bg font-sans text-nx-text">
        <Providers>
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
