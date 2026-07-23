import { useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Mail, MessageSquare, Phone } from "lucide-react";
import { Section } from "./Section";

export function CTA() {
  const formRef = useRef<HTMLFormElement>(null);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formRef.current) return;

    setLoading(true);
    setSuccess(false);

    try {
      const result = await emailjs.sendForm(
        "service_ibhd2si", // Replace later
        "template_kuffw9b", // Replace later
        formRef.current,
        "N5tTJQ8yeBUJZRALP" // Replace later
      );

      console.log("SUCCESS:", result);

      setSuccess(true);
      formRef.current.reset();

      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (error) {
      console.error("FAILED:", error);
      alert("Failed to send message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section id="cta">
      <div className="glass rounded-3xl p-8 md:p-14 relative overflow-hidden">
        <div className="absolute -top-40 -left-20 h-96 w-96 rounded-full bg-gradient-gold opacity-15 blur-3xl" />

        <div className="grid lg:grid-cols-2 gap-10 items-center relative">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Ready to <span className="text-gradient-gold">transform</span>
              <br /> your business?
            </h2>

            <p className="mt-4 text-muted-foreground max-w-md">
              Get a free technical consultation with our senior architects.
              We'll map out a pragmatic path from where you are to where you
              want to be.
            </p>

            <button
              type="button"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-gold px-7 py-4 text-sm font-semibold text-primary-foreground gold-glow hover:scale-105 transition-transform"
            >
              Book a call
            </button>
          </motion.div>

          <motion.form
            ref={formRef}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
            onSubmit={handleSubmit}
          >
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[color:var(--gold)]" />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                required
                className="w-full glass rounded-xl pl-11 pr-4 py-3.5 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-[color:var(--gold)]"
              />
            </div>

            <div className="relative">
              <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[color:var(--gold)]" />
              <input
                type="text"
                name="company"
                placeholder="Company name"
                required
                className="w-full glass rounded-xl pl-11 pr-4 py-3.5 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-[color:var(--gold)]"
              />
            </div>

            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[color:var(--gold)]" />
              <input
                type="tel"
                name="phone"
                placeholder="Phone number"
                className="w-full glass rounded-xl pl-11 pr-4 py-3.5 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-[color:var(--gold)]"
              />
            </div>

            <textarea
              name="message"
              placeholder="Tell us about your project…"
              rows={3}
              required
              className="w-full glass rounded-xl px-4 py-3.5 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-[color:var(--gold)] resize-none"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-gold px-6 py-3.5 text-sm font-semibold text-primary-foreground gold-glow hover:scale-[1.02] transition-transform disabled:opacity-70"
            >
              {loading
                ? "Sending..."
                : success
                  ? "Message Sent ✓"
                  : "Submit request"}
            </button>
          </motion.form>
        </div>
      </div>
    </Section>
  );
}