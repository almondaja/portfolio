"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

const STORAGE_KEY = "audrey.bit.enabled";
const EVENT = "audrey:bit-preference";

let memoryEnabled = true;

function readEnabled(): boolean {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "true" || stored === "false") return stored === "true";
  } catch {
    // Storage can be blocked; fall back to the in-memory value.
  }
  return memoryEnabled;
}

function writeEnabled(value: boolean) {
  memoryEnabled = value;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(value));
  } catch {
    // Ignore storage failures; the in-memory value still updates.
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}

const BitContext = createContext<{ enabled: boolean; toggle: () => void } | null>(null);

export function BitProvider({ children }: { children: React.ReactNode }) {
  const enabled = useSyncExternalStore(subscribe, readEnabled, () => true);
  const toggle = () => writeEnabled(!enabled);

  return <BitContext.Provider value={{ enabled, toggle }}>{children}</BitContext.Provider>;
}

export function useBit() {
  const context = useContext(BitContext);
  if (!context) throw new Error("useBit must be used within BitProvider");
  return context;
}