import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Services as ServicesSection } from "@/components/site/Services";
import { Process } from "@/components/site/Process";
import { CTA } from "@/components/site/CTA";
import { SectionHeader } from "@/components/site/Section";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — NEOAPTECH Engineering Capabilities" },
      { name: "description", content: "Explore NEOAPTECH's full-spectrum services: AI, cloud architecture, web platforms, cybersecurity, analytics and enterprise integration." },
      { property: "og:title", content: "Services — NEOAPTECH" },
      { property: "og:description", content: "Full-spectrum engineering: AI, cloud, security & more." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-6 pt-8">
        <SectionHeader
          eyebrow="Our Services"
          title={<>Engineering excellence <br />across the <span className="text-gradient-gold">entire stack</span></>}
          subtitle="From strategy to shipped software, we deliver end-to-end capability with senior teams only."
        />
      </div>
      <ServicesSection />
      <Process />
      <CTA />
    </Layout>
  );
}
