import { motion } from "framer-motion";

const stats = [
  { v: "2000+", l: "Projects Delivered" },
  { v: "1000+", l: "Enterprise Clients" },
  { v: "500+", l: "AI Models Shipped" },
  { v: "300+", l: "Global Experts" },
];

export function Stats() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-16">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass rounded-2xl p-6 text-center relative overflow-hidden"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-gold opacity-70" />
            <div className="text-4xl font-bold text-gradient-gold">{s.v}</div>
            <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
