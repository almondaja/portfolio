"use client";

import dynamic from "next/dynamic";
import { useBit } from "./BitProvider";

const Bit = dynamic(() => import("./Bit").then((module) => module.Bit), {
  ssr: false,
  loading: () => null,
});

export function BitSlot() {
  const { enabled } = useBit();
  if (!enabled) return null;
  return <Bit />;
}