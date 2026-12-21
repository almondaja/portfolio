"use client";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Menu, X } from "lucide-react";
import { useState } from "react";
import { useBit } from "@/components/bit/BitProvider";

const navItems = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#experiments", label: "Experiments" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { enabled, toggle } = useBit();

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-paper/10 bg-bench/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="Audrey Raymond home">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-board shadow-[0_0_0_4px_rgb(99_181_122_/_0.14)] transition-colors group-hover:bg-copper"
          />
          <span className="font-serif text-lg leading-none text-paper">Audrey Raymond</span>
        </Link>
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-xs text-muted transition-colors hover:text-paper"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <button
          type="button"
          onClick={toggle}
          aria-label={enabled ? "Hide Bit character" : "Show Bit character"}
          className="hidden min-h-11 items-center gap-2 rounded-md border border-paper/10 px-2 py-1 font-mono text-[10px] text-muted transition-colors hover:border-copper/50 hover:text-paper md:inline-flex"
        >
          <Bot className="h-3.5 w-3.5" aria-hidden="true" />
          Bit
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${enabled ? "bg-board" : "bg-paper/30"}`}
          />
        </button>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-md border border-paper/15 text-paper md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
        >
          {isOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-b border-paper/10 bg-bench px-6 pb-5 pt-2 md:hidden"
          >
            <div className="flex flex-col">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex min-h-11 items-center border-b border-paper/5 font-mono text-sm text-paper/80 transition-colors last:border-b-0 hover:text-copper"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <button
              type="button"
              onClick={toggle}
              aria-label={enabled ? "Hide Bit character" : "Show Bit character"}
              className="mt-2 flex min-h-11 items-center justify-between rounded-md border border-paper/10 px-3 font-mono text-xs text-paper/80"
            >
              <span className="flex items-center gap-2">
                <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                Bit character
              </span>
              <span className={enabled ? "text-board" : "text-muted"}>{enabled ? "on" : "off"}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}