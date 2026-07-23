import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Section, SectionHeader } from "./Section";

const items = [
  { q: "AURUM rebuilt our data platform in 90 days. Query latency dropped 8x and our team ships faster than ever.", n: "Elena Márquez", r: "CTO, Northwind Logistics" },
  { q: "The AI copilot they shipped is the most valuable feature we've ever released. Retention jumped 40%.", n: "Sasha Volkov", r: "VP Product, Halcyon" },
  { q: "Rare combination of world-class engineering and genuine partnership. They think like owners.", n: "Marcus Chen", r: "CEO, Vantek" },
];

export function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHeader
        eyebrow="Loved by leaders"
        title={<>Trusted by <span className="text-gradient-gold">forward-thinking</span> teams</>}
      />
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((t, i) => (
          <motion.blockquote
            key={t.n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass glass-hover rounded-2xl p-8"
          >
            <div className="flex gap-1 text-[color:var(--gold)]">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed">"{t.q}"</p>
            <footer className="mt-6 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-gold" />
              <div>
                <div className="text-sm font-semibold">{t.n}</div>
                <div className="text-xs text-muted-foreground">{t.r}</div>
              </div>
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </Section>
  );
}
