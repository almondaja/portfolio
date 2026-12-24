"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useActiveSection } from "@/lib/useActiveSection";

const navItems = [
  { id: "home", href: "/#home", label: "Home" },
  { id: "about", href: "/#about", label: "About" },
  { id: "skills", href: "/#skills", label: "Skills" },
  { id: "projects", href: "/#projects", label: "Projects" },
  { id: "produk", href: "/produk", label: "Produk" },
  { id: "experiments", href: "/#experiments", label: "Experiments" },
];

const homeSectionIds = ["home", "about", "skills", "projects", "experiments", "contact"] as const;

export function Navbar() {
  const pathname = usePathname();
  // Store the path the menu was opened on: any route change (links, back/forward)
  // closes the menu without a setState-in-effect.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const isOpen = openPath === pathname;
  const setIsOpen = (open: boolean) => setOpenPath(open ? pathname : null);
  const [scrolled, setScrolled] = useState(false);
  const observedSection = useActiveSection(homeSectionIds);

  const isHome = pathname === "/";
  const isProduk = pathname === "/produk" || pathname.startsWith("/produk/");
  const activeSection = isHome ? (observedSection === "contact" ? null : observedSection) : isProduk ? "produk" : null;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [isOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = navItems.map((item) => {
    const isActive = activeSection === item.id;
    return (
      <Link
        key={item.id}
        href={item.href}
        aria-current={isActive ? (item.id === "produk" ? "page" : "location") : undefined}
        onClick={() => setIsOpen(false)}
        className={`rounded-full px-3 py-2 text-xs font-extrabold transition-colors ${isActive ? "bg-[#F0EBFF] text-[#7044E7]" : "text-[#77718F] hover:bg-[#F7F5FF] hover:text-[#8155F7]"}`}
      >
        {item.label}
      </Link>
    );
  });

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${scrolled || isOpen ? "border-violet-100/80 bg-[#F5F2FF]/85 shadow-[0_8px_24px_rgba(75,57,130,.06)] backdrop-blur-md" : "border-transparent"}`}
    >
      <div className="mx-auto flex h-[66px] max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/#home" className="inline-flex items-center gap-2.5" aria-label="Raymond home" onClick={() => setIsOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#8E6AF6] to-[#65A9F5] text-sm font-black text-white shadow-md shadow-violet-200">R</span>
          <span className="text-base font-black tracking-tight text-[#292542]">Raymond<span className="text-[#8155F7]">.</span></span>
        </Link>
        <div className="hidden items-center gap-1 rounded-full border border-violet-100 bg-white/85 p-1 shadow-sm backdrop-blur md:flex">{links}</div>
        <Link href="/#contact" className="hidden min-h-10 items-center gap-2 rounded-full bg-[#211D3B] px-4 text-xs font-extrabold text-white shadow-md transition-transform hover:-translate-y-0.5 md:inline-flex">{"Let's talk"} <span aria-hidden="true">↗</span></Link>
        <button type="button" className="grid h-11 w-11 place-items-center rounded-xl border border-violet-100 bg-white text-[#514777] md:hidden" onClick={() => setOpenPath(isOpen ? null : pathname)} aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} aria-controls={isOpen ? "mobile-nav" : undefined}>{isOpen ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
      <AnimatePresence>
        {isOpen && <motion.div id="mobile-nav" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }} className="mx-4 rounded-2xl border border-violet-100 bg-white/95 p-3 shadow-xl backdrop-blur md:hidden"><div className="flex flex-col">{links}<Link href="/#contact" onClick={() => setIsOpen(false)} className="mt-2 rounded-full bg-[#211D3B] px-3 py-3 text-center text-xs font-extrabold text-white">{"Let's talk"}</Link></div></motion.div>}
      </AnimatePresence>
    </nav>
  );
}
