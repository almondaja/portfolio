"use client";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/#home", label: "Home" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#about", label: "About" },
];

const mobileItems = [
  ...navItems,
  { href: "/#experiments", label: "Experiments" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-paper/10 bg-bench/90 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="group inline-flex items-center gap-3" aria-label="Audrey Raymond home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#8E6AF6] to-[#65A9F5] text-sm font-black text-white shadow-md shadow-violet-200">AR</span>
          <span className="text-base font-black tracking-tight text-[#292542]">Audrey Raymond<span className="text-[#8155F7]">.</span></span>
        </Link>
        <div className="hidden items-center gap-1 rounded-full border border-violet-100 bg-white/70 p-1 shadow-sm md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-3 py-2 text-xs font-extrabold text-[#77718F] transition-colors hover:bg-[#F0EBFF] hover:text-[#8155F7]">
              {item.label}
            </Link>
          ))}
        </div>
        <Link href="/#contact" className="hidden min-h-10 items-center gap-2 rounded-full bg-[#211D3B] px-4 text-xs font-extrabold text-white shadow-md transition-transform hover:-translate-y-0.5 md:inline-flex">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </Link>
        <button type="button" className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-100 bg-white text-[#514777] md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} aria-controls="mobile-nav">
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div id="mobile-nav" initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.18}} className="border-t border-violet-100 bg-[#FBFAFF] px-6 pb-5 pt-2 shadow-xl md:hidden">
            <div className="flex flex-col">
              {mobileItems.map((item) => <Link key={item.href} href={item.href} className="flex min-h-12 items-center border-b border-violet-100/70 text-sm font-bold text-[#625A7D] last:border-0 hover:text-[#8155F7]" onClick={() => setIsOpen(false)}>{item.label}</Link>)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
