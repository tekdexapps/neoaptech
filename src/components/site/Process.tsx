import { motion } from "framer-motion";
import { Section, SectionHeader } from "./Section";

const steps = [
  { n: "01", t: "Discover", d: "We audit your stack, map goals, and align on measurable outcomes." },
  { n: "02", t: "Design", d: "Blueprint architecture, UX flows, and technical strategy in tight collaboration." },
  { n: "03", t: "Build", d: "Senior engineers ship in weekly cycles with production-grade quality gates." },
  { n: "04", t: "Scale", d: "Observability, iteration, and continuous optimization for compounding gains." },
];

export function Process() {
  return (
    <Section id="process">
      <SectionHeader
        eyebrow="How we work"
        title={<>A refined <span className="text-gradient-gold">four-phase</span> process</>}
        subtitle="Predictable delivery, transparent milestones, and zero surprises."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 relative">
        {steps.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative"
          >
            <div className="glass glass-hover rounded-2xl p-6 h-full">
              <div className="text-5xl font-display font-bold text-gradient-gold">{s.n}</div>
              <h3 className="mt-4 text-xl font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
