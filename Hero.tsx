"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import Button from "@/components/ui/Button";

const LAYERS = [
  { label: "01 / Frontend", tone: "from-violet/40 to-violet/5" },
  { label: "02 / Backend", tone: "from-teal/30 to-teal/5" },
  { label: "03 / AI Layer", tone: "from-violet/30 to-violet/5" },
  { label: "04 / Security", tone: "from-teal/40 to-teal/5" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-24 pt-20 sm:pt-28">
      <div className="section-shell grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block rounded-full border border-white/10 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-teal"
          >
            Full-Stack · AI · Cybersecurity
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-mist sm:text-5xl lg:text-6xl"
          >
            I build software
            <br />
            <span className="text-gradient">layer by layer.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-mist-dim sm:text-lg"
          >
            {/* TODO: personalize this bio */}
            I&apos;m Jahanzaib, an IT student building toward an international
            career — from full-stack apps to AI-driven and security-conscious
            systems. This portfolio is my stack, made visible.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button href="/#projects" variant="primary">
              View projects
            </Button>
            <Button
              href="/resume.pdf"
              variant="secondary"
              external
              icon={<Download className="h-4 w-4" />}
            >
              Download resume
            </Button>
          </motion.div>
        </div>

        {/* Signature element: layered stack visualization */}
        <div className="relative mx-auto h-[340px] w-full max-w-sm sm:h-[400px]">
          {LAYERS.map((layer, i) => (
            <motion.div
              key={layer.label}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: 0.15 * i + 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`stack-panel absolute left-1/2 w-full -translate-x-1/2 bg-gradient-to-br p-5 ${layer.tone}`}
              style={{
                top: `${i * 22}%`,
                zIndex: LAYERS.length - i,
              }}
            >
              <span className="font-mono text-xs tracking-widest text-mist-dim">
                {layer.label}
              </span>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full bg-stack-gradient"
                  style={{ width: `${70 + i * 7}%` }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="mt-16 flex justify-center"
      >
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="animate-float text-mist-dim transition-colors hover:text-teal"
        >
          <ArrowDown className="h-5 w-5" />
        </a>
      </motion.div>
    </section>
  );
}
