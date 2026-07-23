import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Section, SectionHeader } from "@/components/site/Section";
import { CTA } from "@/components/site/CTA";
import { Mail, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Start Your Project with NEOAPTECH" },
      { name: "description", content: "Book a free consultation with NEOAPTECH's senior architects. Global response within 24 hours." },
      { property: "og:title", content: "Contact — NEOAPTECH" },
      { property: "og:description", content: "Book a free consultation with senior architects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const contacts = [
    { icon: Mail, label: "Email", v: "hello@NeoAptech.ai" },
    { icon: Phone, label: "Phone", v: "+1 (415) 555-0180" },
    { icon: MapPin, label: "HQ", v: "San Francisco · London · Singapore" },
  ];
  return (
    <Layout>
      <Section>
        <SectionHeader
          eyebrow="Get in touch"
          title={<>Let's build something <span className="text-gradient-gold">extraordinary</span></>}
          subtitle="Tell us about your project. A senior architect will respond within one business day."
        />
        <div className="grid gap-4 md:grid-cols-3 mb-10">
          {contacts.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass glass-hover rounded-2xl p-6 flex items-center gap-4"
            >
              <div className="h-12 w-12 shrink-0 rounded-xl bg-gradient-gold flex items-center justify-center">
                <c.icon className="h-5 w-5 text-black" />
              </div>
              <div className="min-w-0">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">{c.label}</div>
                <div className="text-sm font-semibold truncate">{c.v}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
      <CTA />
    </Layout>
  );
}
