"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { footerData } from "@/data/footer.data";
import { navData } from "@/data/nav.data";

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <footer id={footerData.id} ref={ref} className="pt-24 md:pt-32 pb-10">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-6"
        >
          — {footerData.eyebrow}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight max-w-3xl"
        >
          {footerData.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed"
        >
          {footerData.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-14 grid md:grid-cols-3 gap-10 border-t border-border pt-10"
        >
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-3">
              Yazışma
            </p>
            <a
              href={`mailto:${footerData.email}`}
              className="font-serif text-lg hover:text-primary transition-colors block"
            >
              {footerData.email}
            </a>
            <p className="mt-1 text-sm text-muted-foreground">{footerData.phone}</p>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-3">
              Ofis
            </p>
            <p className="text-sm leading-relaxed">{footerData.address}</p>
            <p className="mt-1 text-sm text-muted-foreground">{footerData.hours}</p>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-3">
              Takip
            </p>
            <ul className="space-y-1.5">
              {footerData.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="text-sm hover:text-primary transition-colors"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <div className="mt-20 pt-8 border-t border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <span className="font-serif text-base">{navData.logo}</span>
          <span className="text-xs text-muted-foreground">{footerData.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
