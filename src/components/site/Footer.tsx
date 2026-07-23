import { Link } from "@tanstack/react-router";
import { Sparkles, Send, Rss, Globe, Mail } from "lucide-react";
import logo from "../../assets/logo.png"
export function Footer() {
  return (
    <footer className="relative border-t border-[color:var(--gold)]/15 mt-32">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="h-20 w-20">
              <img src={logo} alt="logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col items-center">
              <span className="font-display font-bold text-2xl leading-none">
                NEO<span className="text-gradient-gold">APTECH</span>
              </span>
              <span className="text-xs font-medium text-[#eab308] tracking-widest mt-[-1px] leading-none">
                SOLUTIONS INC
              </span>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm">
            Engineering intelligent digital solutions for enterprises ready to move at the speed of AI.
          </p>
          <div className="mt-6 flex gap-3">
            {[Send, Globe, Rss, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="h-10 w-10 rounded-lg glass glass-hover flex items-center justify-center text-[color:var(--gold)]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-[color:var(--gold)]">Company</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-foreground">About</Link></li>
            <li><Link to="/services" className="hover:text-foreground">Services</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-[color:var(--gold)]">Solutions</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>AI Integration</li>
            <li>Cloud Systems</li>
            <li>Web Platforms</li>
            <li>Cybersecurity</li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/5 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} NEOAPTECH — Crafted with precision.
      </div>
    </footer>
  );
}
