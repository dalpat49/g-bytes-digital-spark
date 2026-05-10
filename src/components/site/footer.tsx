import { Link } from "@tanstack/react-router";
import { Sparkles, Github, Twitter, Linkedin, Mail, MapPin, ArrowUpRight } from "lucide-react";

const cols = [
  {
    title: "Services",
    items: [
      ["Web Development", "/services/web-development"],
      ["App Development", "/services/app-development"],
      ["AI Solutions", "/services/ai"],
      ["SaaS Development", "/services/saas"],
      ["ERP / CRM", "/services/erp-crm"],
      ["UI/UX Design", "/services/ui-ux"],
      ["API Integration", "/services/api"],
    ],
  },
  {
    title: "Company",
    items: [
      ["About", "/about"],
      ["Team", "/team"],
      ["Careers", "/careers"],
      ["Testimonials", "/testimonials"],
      ["Portfolio", "/portfolio"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Resources",
    items: [
      ["Blog", "/blog"],
      ["Technologies", "/technologies"],
      ["Pricing", "/pricing"],
      ["FAQ", "/faq"],
      ["Support", "/support"],
    ],
  },
  {
    title: "Legal",
    items: [
      ["Terms", "/terms"],
      ["Privacy", "/privacy"],
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-border">
      <div className="absolute inset-0 grid-bg grid-fade opacity-50" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[60rem] rounded-full gradient-primary opacity-20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-xl gradient-primary glow">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </span>
              <span className="font-display text-xl font-bold">G-<span className="gradient-text">Bytes</span></span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Building powerful digital solutions for ambitious teams. Web, mobile, AI, and everything in between — engineered in Rajasthan, deployed worldwide.
            </p>
            <div className="mt-6 space-y-2 text-sm">
              <a href="mailto:info@g-bytes.in" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                <Mail className="h-4 w-4" /> info@g-bytes.in
              </a>
              <p className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" /> Rajasthan, India
              </p>
            </div>
            <div className="mt-6 flex gap-2">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-lg border border-border hover:bg-muted glow-hover">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {cols.map((c) => (
              <div key={c.title}>
                <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">{c.title}</h4>
                <ul className="mt-4 space-y-2.5">
                  {c.items.map(([label, to]) => (
                    <li key={to}>
                      <Link to={to} className="group inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition">
                        {label}
                        <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} G-Bytes. All rights reserved.</p>
          <p className="font-mono">g-bytes.in · Crafted with precision</p>
        </div>
      </div>
    </footer>
  );
}
