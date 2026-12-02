"use client";

import { ToastProvider } from "@heroui/react";
import { MotionConfig } from "motion/react";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <ToastProvider placement="bottom end" />
    </MotionConfig>
  );
}