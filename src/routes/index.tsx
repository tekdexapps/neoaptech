import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Hero } from "@/components/site/Hero";
import { Stats } from "@/components/site/Stats";
import { Services } from "@/components/site/Services";
import { Solutions } from "@/components/site/Solutions";
import { Process } from "@/components/site/Process";
import { Testimonials } from "@/components/site/Testimonials";
import { CTA } from "@/components/site/CTA";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NEOAPTECH — Intelligent Digital Solutions for Modern Enterprises" },
      { name: "description", content: "NEOAPTECH engineers premium AI, cloud, and web platforms that scale. Trusted by 1000+ enterprise teams for mission-critical digital transformation." },
      { property: "og:title", content: "NEOAPTECH — Intelligent Digital Solutions" },
      { property: "og:description", content: "Premium AI & cloud engineering for modern enterprises." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <Layout>
      <Hero />
      <Stats />
      <Services />
      <Solutions />
      <Process />
      <Testimonials />
      <CTA />
    </Layout>
  );
}
