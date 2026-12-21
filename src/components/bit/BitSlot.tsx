"use client";

import dynamic from "next/dynamic";
import { useBit } from "./BitProvider";
import type { BitVariant } from "./types";

const Bit = dynamic(() => import("./Bit").then((module) => module.Bit), {
  ssr: false,
  loading: () => null,
});

export function BitSlot({ variant, className = "" }: { variant: BitVariant; className?: string }) {
  const { enabled } = useBit();
  if (!enabled) return null;

  return (
    <div className={`flex justify-center ${className}`}>
      <Bit variant={variant} />
    </div>
  );
}