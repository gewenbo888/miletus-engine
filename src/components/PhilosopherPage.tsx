"use client";
import { useLang, bi } from "@/lib/i18n";
import { SectionHead, Panel, Eyebrow } from "@/components/ui";
import { Philosopher } from "@/data/philosophers";

export function PhilosopherPage({
  p, eyebrow, diagram,
}: { p: Philosopher; eyebrow: string; diagram?: React.ReactNode }) {
  const { lang } = useLang();
  const L = (en: string, zh: string) => (lang === "zh" ? zh : en);

  return (
    <div className="mx-auto max-w-[1500px] px-4 lg:px-8 pt-14">
      {/* header */}
      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-10 items-start">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <div className="mt-3 flex items-baseline gap-4 flex-wrap">
            <h1 className="h-display text-4xl md:text-6xl text-parch">{L(p.name_en, p.name_zh)}</h1>
            <span className="h-display text-3xl text-gold/70">{p.greek}</span>
          </div>
          <div className="mt-2 mono text-[11px] uppercase tracking-widest text-ink-mute">{L(p.dates_en, p.dates_zh)}</div>
          <p className="mt-3 h-display h-italic text-xl text-teal">{L(p.epithet_en, p.epithet_zh)}</p>
          <p className="mt-5 text-ink-dim font-serif text-[15px] md:text-[16px] leading-relaxed max-w-2xl">{L(p.lede_en, p.lede_zh)}</p>
          <div className="rule mt-6" />
        </div>

        <div className="panel rounded-md p-6 panel-glow-gold panel-gold">
          <Eyebrow className="text-goldlt">{bi("ARCHĒ · FIRST PRINCIPLE", "本原 · ἀρχή", lang)}</Eyebrow>
          <div className="mt-2 h-display text-3xl text-goldlt">{L(p.arche_en, p.arche_zh)}</div>
          {diagram ? <div className="mt-5">{diagram}</div> : null}
        </div>
      </div>

      {/* doctrines */}
      <section className="mt-12 grid md:grid-cols-2 gap-4">
        {p.doctrines.map((d, i) => (
          <Panel key={i} code={`§ ${i + 1}`} title={L(d.term_en, d.term_zh)}>
            <p className="text-[14px] text-ink-dim font-serif leading-relaxed">{L(d.body_en, d.body_zh)}</p>
          </Panel>
        ))}
      </section>

      {/* why it matters + legacy */}
      <section className="mt-10 grid lg:grid-cols-2 gap-4">
        <div className="panel rounded-md p-6">
          <Eyebrow>{bi("WHY IT MATTERS", "何以重要", lang)}</Eyebrow>
          <p className="mt-3 text-[15px] text-ink-dim font-serif leading-relaxed">{L(p.why_en, p.why_zh)}</p>
        </div>
        <div className="parchment rounded-md p-6">
          <div className="eyebrow">{bi("THE LONG SHADOW", "漫长的投影", lang)}</div>
          <p className="mt-3 text-[15px] text-[#3a3326] font-serif leading-relaxed">{L(p.legacy_en, p.legacy_zh)}</p>
        </div>
      </section>
    </div>
  );
}
