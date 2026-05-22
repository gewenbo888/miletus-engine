"use client";
import { clsx } from "clsx";

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={clsx("eyebrow", className)}>{children}</div>;
}

export function SectionHead({
  eyebrow, title, lede, className,
}: { eyebrow?: React.ReactNode; title: React.ReactNode; lede?: React.ReactNode; className?: string }) {
  return (
    <div className={clsx("max-w-3xl", className)}>
      {eyebrow ? <Eyebrow className="mb-3">{eyebrow}</Eyebrow> : null}
      <h2 className="h-display text-3xl md:text-5xl text-parch">{title}</h2>
      {lede ? <p className="mt-4 text-ink-dim text-[15px] md:text-[16px] leading-relaxed font-serif max-w-2xl">{lede}</p> : null}
      <div className="rule mt-6" />
    </div>
  );
}

export function Panel({
  title, code, glow, className, children,
}: {
  title?: React.ReactNode; code?: string;
  glow?: "teal" | "gold" | "none"; className?: string; children: React.ReactNode;
}) {
  const g = glow === "teal" ? "panel-glow" : glow === "gold" ? "panel-glow-gold panel-gold" : "";
  return (
    <section className={clsx("panel rounded-md", g, className)}>
      {(title || code) ? (
        <>
          <div className="flex items-center gap-3 px-4 pt-3 pb-2">
            {code ? <span className="mono text-[10px] text-teal tracking-widest">{code}</span> : null}
            {title ? <div className="mono text-[11px] uppercase tracking-[0.16em] text-ink-dim">{title}</div> : null}
          </div>
          <div className="dotline mx-4" />
        </>
      ) : null}
      <div className="p-4">{children}</div>
    </section>
  );
}

export function Stat({
  label, value, sub, accent = "teal",
}: { label: string; value: React.ReactNode; sub?: string; accent?: "teal" | "gold" | "violet" | "rouge" }) {
  const color = { teal: "text-teal", gold: "text-goldlt", violet: "text-violet", rouge: "text-rouge" }[accent];
  return (
    <div className="panel rounded-md p-4">
      <div className="mono text-[10px] uppercase tracking-widest text-ink-mute">{label}</div>
      <div className={clsx("h-display text-3xl mt-1", color)}>{value}</div>
      {sub ? <div className="mono text-[10px] text-ink-mute mt-1 tracking-wide">{sub}</div> : null}
    </div>
  );
}
