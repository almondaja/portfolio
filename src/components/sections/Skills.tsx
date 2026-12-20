"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Laptop,
  Zap,
  Terminal,
  Cpu,
  FileCode,
  GitBranch,
  Server,
  Wifi,
  Plug,
  Bug,
  Bot,
} from "lucide-react";
import { skills } from "@/data/portfolio";

const categoryIcons: Record<string, typeof Code2> = {
  programming: Code2,
  development: Laptop,
  database: Database,
  tools: Terminal,
  specializations: Cpu,
};

const SKILL_ICONS: Record<string, typeof Code2> = {
  code: Code2,
  database: Database,
  layout: Laptop,
  server: Server,
  "git-branch": GitBranch,
  "file-code": FileCode,
  github: GitBranch,
  terminal: Terminal,
  wifi: Wifi,
  cpu: Cpu,
  zap: Zap,
  plug: Plug,
  bug: Bug,
  bot: Bot,
};

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-gray-950/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Skills & Tools
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400"
          >
            Technologies I work with and explore
          </motion.p>
        </div>

        <div className="space-y-12">
          {Object.entries(skills).map(([category, items]) => {
            const IconComponent = categoryIcons[category];
            return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-cyan-500/10 rounded-lg flex items-center justify-center">
                  <IconComponent className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-xl font-semibold text-white capitalize">{category}</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {items.map((skill) => {
                    const SkillIcon = SKILL_ICONS[skill.icon] ?? Zap;
                    return (
                  <motion.div
                    key={skill.name}
                    whileHover={{ y: -2 }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5 hover:border-cyan-500/50 transition-colors cursor-default"
                  >
                    <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-cyan-300">
                      <SkillIcon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-gray-200">{skill.name}</span>
                   </motion.div>
                    );
                })}
              </div>
            </motion.div>
          )})}
        </div>
      </div>
    </section>
  );
}