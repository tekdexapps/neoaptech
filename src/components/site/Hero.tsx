import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Zap, TrendingUp } from "lucide-react";
import { Link } from "@tanstack/react-router";
import bgImage from "@/assets/background.png";

export function Hero() {
  const [isButtonHovered, setIsButtonHovered] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#0a0a0a] flex flex-col">

      {/* ── Full-bleed background: the holographic cube scene ── */}
      {/* The background.png is wide panoramic: dark tiles + cube in right 50% */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          // Pull image left so cube sits in the right half of the viewport
          backgroundPosition: "60% center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Left dark fade — keeps text readable without killing the cube */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to right, rgba(8,8,8,1) 0%, rgba(8,8,8,0.96) 28%, rgba(8,8,8,0.7) 44%, rgba(8,8,8,0.1) 60%, transparent 72%)",
        }}
      />
      {/* Top + bottom fade for depth */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(8,8,8,0.55) 0%, transparent 18%, transparent 75%, rgba(8,8,8,0.6) 100%)",
        }}
      />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/*  TOP BADGE — centred just like the reference                        */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div className="relative z-10 flex justify-center pt-7">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-2 text-xs font-medium text-[#eab308]"
        >
          <Zap className="h-3.5 w-3.5 mt-1px" />
          Next-Gen AI &amp; Cloud Solutions
        </motion.div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/*  MAIN CONTENT ROW                                                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto max-w-[1280px] w-full px-8 lg:px-16 pb-10 pt-10 flex items-center min-h-[520px]">

        {/* LEFT COLUMN — text */}
        <div className="w-[48%] flex flex-col">

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[3.25rem] md:text-[4rem] lg:text-[4.5rem] font-bold leading-[1.06] tracking-[-0.02em]"
          >
            <span className="text-white">Architecting the</span>
            <br />
            <span className="text-gradient-gold">Future of Enterprise</span>
            <br />
            <span className="text-gradient-gold">Intelligence</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 text-[0.95rem] md:text-base text-gray-400 leading-[1.7] max-w-[420px]"
          >
            Custom AI Solutions, Python, Web Dev, Intelligent Agents, and Cloud
            Infrastructure – built for modern scale and competitive advantage.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/contact"
              onMouseEnter={() => setIsButtonHovered(true)}
              onMouseLeave={() => setIsButtonHovered(false)}
              className="group/btn inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-semibold text-black transition-all duration-200 hover:scale-105"
              style={{
                boxShadow: isButtonHovered
                  ? "0 0 48px rgba(234,179,8,0.5), 0 0 90px rgba(234,179,8,0.2)"
                  : "0 0 28px rgba(234,179,8,0.25)",
              }}
            >
              Explore Solutions
              <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
            </Link>

            <a
              href="#services"
              className="inline-flex items-center rounded-full border border-white/22 bg-transparent px-7 py-3.5 text-sm font-semibold text-white hover:border-[#eab308]/50 hover:text-[#eab308] transition-colors duration-200"
            >
              Schedule a Consult
            </a>
          </motion.div>

          {/* Partners */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-12 flex items-center gap-0 border-t border-white/[0.07] pt-6"
          >
            {["Nexora", "Vantiq", "Orbital AI", "Luminai", "Halcyon"].map((b, i) => (
              <span key={b} className="flex items-center">
                {i > 0 && (
                  <span className="mx-4 text-white/20 text-sm select-none">|</span>
                )}
                <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-gray-500 hover:text-gray-300 transition-colors cursor-default">
                  {b}
                </span>
              </span>
            ))}
          </motion.div>
        </div>

        {/* RIGHT COLUMN — empty, the bg image cube lives here */}
        <div className="flex-1" />
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/*  +14.5% Eff. Gain BADGE — absolute top-right, over cube             */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="absolute top-8 right-10 z-20 rounded-xl px-4 py-2.5 text-right"
        style={{
          background: "rgba(14,11,4,0.88)",
          border: "1px solid rgba(212,175,55,0.25)",
          backdropFilter: "blur(14px)",
          boxShadow: "0 4px 28px rgba(212,175,55,0.12)",
        }}
      >
        <div className="text-base font-bold text-[#eab308] leading-tight">
          +14.5%
        </div>
        <div className="text-[10px] uppercase tracking-widest text-gray-400 font-medium mt-0.5">
          Eff. Gain
        </div>
      </motion.div>

    </section>
  );
}
