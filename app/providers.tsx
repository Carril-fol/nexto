"use client";

import { ToastProvider } from "@heroui/react";
import { MotionConfig } from "motion/react";
import { SWRConfig } from "swr";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SWRConfig value={{ revalidateOnFocus: false }}>
      <MotionConfig reducedMotion="user">
        {children}
        <ToastProvider placement="bottom end" />
      </MotionConfig>
    </SWRConfig>
  );
}
