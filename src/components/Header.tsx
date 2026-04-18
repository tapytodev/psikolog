"use client";

import { motion } from "framer-motion";
import { navData } from "@/data/nav.data";

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="absolute top-0 left-0 right-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-6 flex items-center justify-between">
        <a href="#" className="font-serif text-lg tracking-tight">
          {navData.logo}
        </a>
        <nav className="hidden md:flex items-center gap-10">
          {navData.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={navData.cta.href}
          className="text-sm border-b border-foreground pb-0.5 hover:text-primary hover:border-primary transition-colors"
        >
          {navData.cta.label}
        </a>
      </div>
    </motion.header>
  );
}
