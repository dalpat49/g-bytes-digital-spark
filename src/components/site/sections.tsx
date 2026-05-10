import { type ReactNode } from "react";

export function Section({ id, className = "", children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-7xl px-4 sm:px-6 py-20 sm:py-28 ${className}`}>
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/30 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
      <span className="h-1.5 w-1.5 rounded-full gradient-primary" />
      {children}
    </span>
  );
}

export function SectionHeader({
  eyebrow, title, sub, align = "center",
}: { eyebrow?: string; title: ReactNode; sub?: ReactNode; align?: "center" | "left" }) {
  return (
    <div className={`reveal ${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-4 text-balance text-3xl sm:text-5xl font-bold tracking-tight">{title}</h2>
      {sub && <p className="mt-4 text-base sm:text-lg text-muted-foreground">{sub}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow, title, sub, children,
}: { eyebrow?: string; title: ReactNode; sub?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg grid-fade opacity-60" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-[60rem] rounded-full gradient-primary opacity-20 blur-3xl animate-blob" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 py-24 sm:py-32 text-center">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="mt-5 text-balance text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
          {title}
        </h1>
        {sub && <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground">{sub}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
