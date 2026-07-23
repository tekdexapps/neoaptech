import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Section, SectionHeader } from "@/components/site/Section";
import { Stats } from "@/components/site/Stats";
import { Testimonials } from "@/components/site/Testimonials";
import { CTA } from "@/components/site/CTA";
import { motion } from "framer-motion";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — NEOAPTECH Senior Engineering Collective" },
      { name: "description", content: "Meet NEOAPTECH: a senior collective of AI architects, cloud engineers, and product designers building premium digital infrastructure." },
      { property: "og:title", content: "About — NEOAPTECH" },
      { property: "og:description", content: "Senior engineering collective for modern enterprises." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <Layout>
      <Section>
        <SectionHeader
          eyebrow="About us"
          title={<>Precision engineering, <span className="text-gradient-gold">honest partnership</span></>}
          subtitle="NEOAPTECH is a senior collective. No juniors, no handoffs, no fluff — just measurable outcomes shipped with rigor."
        />
        <div className="grid lg:grid-cols-2 gap-10 items-center mt-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4 text-muted-foreground"
          >
            <p>Founded on the belief that great software compounds, NEOAPTECH brings together AI researchers, cloud architects, and product designers with over a decade of shipping infrastructure for the world's most demanding companies.</p>
            <p>We measure ourselves in real outcomes — latency saved, revenue generated, teams unlocked. Every engagement is a partnership, not a transaction.</p>
            <p>Our operating principle is simple: fewer, better people, moving faster than any large firm can.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 gold-glow"
          >
            <div className="text-6xl font-bold text-gradient-gold">10+</div>
            <div className="text-sm text-muted-foreground uppercase tracking-widest">Years compounding</div>
            <div className="mt-8 space-y-4">
              {[
                ["Global regions", "12"],
                ["Senior engineers", "300+"],
                ["Enterprise clients", "1000+"],
                ["Uptime SLA", "99.99%"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-sm text-muted-foreground">{k}</span>
                  <span className="text-lg font-semibold text-[color:var(--gold)]">{v}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>
      <Stats />
      <Testimonials />
      <CTA />
    </Layout>
  );
}
