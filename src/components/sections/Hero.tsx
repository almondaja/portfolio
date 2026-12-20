"use client";

import { motion } from "framer-motion";
import NextLink from "next/link";
import { Mail, GitBranch, Link as LucideLink, Code, ArrowRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/useCursor";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-black/[0.8] z-0" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      </div>

      <div className="relative z-20 w-full max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center text-center gap-8"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-medium uppercase tracking-wider">
            Available for opportunities
          </span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight"
          >
            Hey, I&apos;m <span className="text-cyan-400">Audrey.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-4 text-lg md:text-xl text-gray-400 max-w-xl leading-relaxed"
          >
            Informatics student exploring technology, building things with code, and
            experimenting with AI, automation, and IoT.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-4 pt-4"
          >
            <NextLink
              href="#projects"
              className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold rounded-full transition-all duration-300 flex items-center gap-2"
            >
              Explore Projects <ArrowRight className="w-4 h-4" />
            </NextLink>
            <NextLink
              href="#contact"
              className="px-8 py-4 border border-white/20 hover:bg-white/10 text-white font-semibold rounded-full transition-all duration-300 flex items-center gap-2"
            >
              Contact Me <ArrowRight className="w-4 h-4" />
            </NextLink>
          </motion.div>

          <div className="mt-8 flex items-center gap-6 opacity-50 group-hover:opacity-100 transition-opacity">

          <div className="mt-8 flex items-center gap-6 opacity-50 group-hover:opacity-100 transition-opacity">
            <a href="#" className="group relative">
              <Code className="w-5 h-5 text-cyan-400 group-hover:text-white transition-colors" />
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Developer
              </span>
            </a>
            <a href="#" className="group relative">
              <Mail className="w-5 h-5 text-white group-hover:text-cyan-400 transition-colors" />
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Email
              </span>
            </a>
            <a href="#" className="group relative">
              <GitBranch className="w-5 h-5 text-white group-hover:text-cyan-400 transition-colors" />
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                GitHub
              </span>
            </a>
            <a href="#" className="group relative">
              <LucideLink className="w-5 h-5 text-white group-hover:text-cyan-400 transition-colors" />
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                LinkedIn
              </span>
            </a>
          </div>
        </div>
        </motion.div>
      </div>
    </section>
  );
}