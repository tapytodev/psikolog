"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { aboutData } from "@/data/about.data";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="hakkimda" ref={ref} className="py-24 md:py-40 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-6"
        >
          — {aboutData.eyebrow}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight max-w-3xl"
        >
          {aboutData.title}
        </motion.h2>

        <div className="mt-16 grid md:grid-cols-12 gap-12">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="md:col-span-5"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <Image
                src={aboutData.image}
                alt={aboutData.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover grayscale"
              />
            </div>
          </motion.div>

          {/* Text + meta */}
          <div className="md:col-span-7 md:pl-8 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-5"
            >
              {aboutData.paragraphs.map((p, i) => (
                <p key={i} className="text-base md:text-lg text-foreground/80 leading-relaxed">
                  {p}
                </p>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="border-t border-border pt-8"
            >
              <p className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-5">
                Eğitim & Formasyon
              </p>
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                {aboutData.credentials.map((c) => (
                  <li key={c.title} className="flex flex-col">
                    <span className="font-serif text-base">{c.title}</span>
                    <span className="text-sm text-muted-foreground">{c.detail}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="border-t border-border pt-8"
            >
              <p className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-5">
                Çalıştığım Alanlar
              </p>
              <ul className="flex flex-wrap gap-x-2 gap-y-3">
                {aboutData.areas.map((a, i) => (
                  <li key={a} className="text-sm text-foreground/80">
                    {a}
                    {i < aboutData.areas.length - 1 && (
                      <span className="text-muted-foreground/50 ml-2">·</span>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
