"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { id: "home", href: "/#home", label: "Home" },
  { id: "about", href: "/#about", label: "About" },
  { id: "skills", href: "/#skills", label: "Skills" },
  { id: "projects", href: "/#projects", label: "Projects" },
  { id: "produk", href: "/produk", label: "Produk" },
  { id: "experiments", href: "/#experiments", label: "Experiments" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = navItems.map(({ id }) => document.getElementById(id)).filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.15, 0.4] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const links = navItems.map((item) => (
    <Link key={item.id} href={item.href} aria-current={activeSection === item.id ? "location" : undefined} onClick={() => setIsOpen(false)} className={`rounded-full px-3 py-2 text-xs font-extrabold transition-colors ${activeSection === item.id ? "bg-[#F0EBFF] text-[#7044E7]" : "text-[#77718F] hover:bg-[#F7F5FF] hover:text-[#8155F7]"}`}>
      {item.label}
    </Link>
  ));

  return (
    <nav aria-label="Main navigation" className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-[66px] max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/#home" className="inline-flex items-center gap-2.5" aria-label="Raymond home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#8E6AF6] to-[#65A9F5] text-sm font-black text-white shadow-md shadow-violet-200">R</span>
          <span className="text-base font-black tracking-tight text-[#292542]">Raymond<span className="text-[#8155F7]">.</span></span>
        </Link>
        <div className="hidden items-center gap-1 rounded-full border border-violet-100 bg-white/85 p-1 shadow-sm backdrop-blur md:flex">{links}</div>
        <Link href="/#contact" className="hidden min-h-10 items-center gap-2 rounded-full bg-[#211D3B] px-4 text-xs font-extrabold text-white shadow-md transition-transform hover:-translate-y-0.5 md:inline-flex">{"Let's talk"} <span aria-hidden="true">↗</span></Link>
        <button type="button" className="grid h-11 w-11 place-items-center rounded-xl border border-violet-100 bg-white text-[#514777] md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} aria-controls="mobile-nav">{isOpen ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
      <AnimatePresence>
        {isOpen && <motion.div id="mobile-nav" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }} className="mx-4 rounded-2xl border border-violet-100 bg-white/95 p-3 shadow-xl backdrop-blur md:hidden"><div className="flex flex-col">{links}<Link href="/#contact" onClick={() => setIsOpen(false)} className="mt-2 rounded-full bg-[#211D3B] px-3 py-3 text-center text-xs font-extrabold text-white">{"Let's talk"}</Link></div></motion.div>}
      </AnimatePresence>
    </nav>
  );
}
