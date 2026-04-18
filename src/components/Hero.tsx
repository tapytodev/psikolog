"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { heroData } from "@/data/hero.data";

export default function Hero() {
  const { title, highlight } = heroData;
  const parts = title.split(highlight);

  return (
    <section className="relative min-h-screen pt-28 md:pt-32 pb-16">
      <div className="mx-auto max-w-7xl px-6 md:px-10 grid md:grid-cols-12 gap-10 md:gap-16 items-center">
        {/* Left: Text */}
        <div className="md:col-span-7 md:pr-8">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-8"
          >
            — {heroData.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight"
          >
            {parts[0]}
            <span className="italic text-primary">{highlight}</span>
            {parts[1]}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed"
          >
            {heroData.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-6"
          >
            <a
              href={heroData.primaryCta.href}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 rounded-full text-sm hover:opacity-90 transition-opacity"
            >
              {heroData.primaryCta.label}
              <span aria-hidden>→</span>
            </a>
            <a
              href={heroData.secondaryCta.href}
              className="text-sm border-b border-foreground/40 pb-0.5 hover:border-foreground transition-colors"
            >
              {heroData.secondaryCta.label}
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-16 grid grid-cols-3 gap-6 max-w-lg border-t border-border pt-8"
          >
            {heroData.meta.map((m) => (
              <div key={m.label}>
                <dt className="text-[11px] tracking-[0.15em] uppercase text-muted-foreground">
                  {m.label}
                </dt>
                <dd className="mt-2 text-sm font-serif">{m.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Right: Image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="md:col-span-5 relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
            <Image
              src={heroData.image}
              alt={heroData.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute -bottom-4 -left-4 hidden md:block text-[11px] tracking-[0.2em] uppercase text-muted-foreground rotate-[-90deg] origin-top-left">
            İstanbul · Nişantaşı
          </div>
        </motion.div>
      </div>
    </section>
  );
}
