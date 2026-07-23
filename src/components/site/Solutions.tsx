import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Section } from "./Section";

export function Solutions() {
  return (
    <Section id="solutions">
      <div className="glass rounded-3xl p-10 md:p-16 relative overflow-hidden">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-gradient-gold opacity-20 blur-3xl" />
        <div className="grid lg:grid-cols-2 gap-12 items-center relative">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex text-xs uppercase tracking-widest text-[color:var(--gold)] font-semibold">
              Delivering excellence
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">
              Precision engineering by <span className="text-gradient-gold">the numbers</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              A decade of shipping mission-critical systems has taught us one thing: quality compounds. Every service we deliver is measured, refined, and accountable.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Dedicated senior engineers only — no juniors",
                "SLA-backed 99.99% uptime commitment",
                "Weekly demos and full transparency dashboards",
                "SOC 2 & ISO 27001 aligned operations",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-[color:var(--gold)] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <button className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-gold px-6 py-3 text-sm font-semibold text-primary-foreground gold-glow hover:scale-105 transition-transform">
              Learn more <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="glass rounded-2xl p-8 relative overflow-hidden">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Delivery Rate</div>
                  <div className="mt-2 text-6xl font-bold text-gradient-gold">90%</div>
                  <div className="text-xs text-muted-foreground mt-1">On-time & on-budget</div>
                </div>
                <div className="h-20 w-20 rounded-full bg-gradient-gold gold-glow animate-pulse-gold" />
              </div>
              <div className="mt-8">
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-muted-foreground">Status</span>
                  <span className="text-[color:var(--gold)] font-semibold">100%</span>
                </div>
                <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-gradient-gold rounded-full"
                  />
                </div>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {["Design", "Build", "Ship"].map((s) => (
                  <div key={s} className="rounded-xl border border-[color:var(--gold)]/20 p-3 text-center">
                    <div className="text-xs text-muted-foreground">{s}</div>
                    <div className="text-lg font-bold text-[color:var(--gold)]">✓</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
