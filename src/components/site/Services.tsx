import { motion } from "framer-motion";
import {
  Brain, Cloud, Code2, ShieldCheck, LineChart, Layers,
} from "lucide-react";
import { Section, SectionHeader } from "./Section";

const services = [
  { icon: Brain, title: "AI & Machine Learning", desc: "Custom models, LLM integration, and intelligent automation that learn and evolve with your data." },
  { icon: Cloud, title: "Cloud Architecture", desc: "Elastic, multi-region infrastructure engineered for scale, security, and low latency." },
  { icon: Code2, title: "Enterprise Software & Digital Experiences", desc: "Intelligent software, ServiceNow, and digital solutions engineered for scale, performance, and innovation" },
  { icon: ShieldCheck, title: "Cybersecurity", desc: "Zero-trust protection, threat monitoring, and compliance-ready security operations." },
  { icon: LineChart, title: "Data & Analytics", desc: "Real-time pipelines, dashboards, and insights that turn raw data into decisions." },
  { icon: Layers, title: "Enterprise Integration", desc: "Seamless orchestration across ERPs, CRMs, and internal tools with reliable APIs." },
];

export function Services() {
  return (
    <Section id="services">
      <SectionHeader
        eyebrow="What we do"
        title={<>Comprehensive IT solutions <br />for <span className="text-gradient-gold">modern teams</span></>}
        subtitle="End-to-end capability across strategy, engineering and operations — delivered by a single senior team."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group glass glass-hover rounded-2xl p-8 relative overflow-hidden"
          >
            <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[color:var(--gold)]/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              <div className="h-12 w-12 rounded-xl bg-gradient-gold flex items-center justify-center gold-glow">
                <s.icon className="h-6 w-6 text-black" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              {/* <div className="mt-6 text-xs text-[color:var(--gold)] font-medium uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                Explore →
              </div> */}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
