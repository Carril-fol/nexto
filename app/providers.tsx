"use client";

import { ToastProvider } from "@heroui/react";
import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";
import { SWRConfig } from "swr";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    // .dark on <html>, the class HeroUI's theme switches on; follows the OS until the user picks one
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <SWRConfig value={{ revalidateOnFocus: false }}>
        <MotionConfig reducedMotion="user">
          {children}
          <ToastProvider placement="bottom end" />
        </MotionConfig>
      </SWRConfig>
    </ThemeProvider>
  );
}
