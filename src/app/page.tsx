"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center z-10 px-6 max-w-4xl"
      >
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-blue-400 font-medium tracking-widest text-sm uppercase mb-6"
        >
          Welcome to the Future
        </motion.p>

        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-tight">
          DYD's <span className="text-gradient-blue">Spirit</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
          We are a group of innovators dedicated to <span className="text-foreground font-semibold">Thinking Beyond The Normal</span>.
          Explore our visionary projects and join us on this journey.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/projects"
            className="group relative px-8 py-4 bg-foreground text-background rounded-full font-bold text-lg hover:opacity-90 transition-all flex items-center gap-2"
          >
            Explore Projects
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/contact"
            className="px-8 py-4 rounded-full font-medium text-lg text-foreground border border-foreground/20 hover:bg-foreground/5 transition-all backdrop-blur-sm"
          >
            Get in Touch
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
