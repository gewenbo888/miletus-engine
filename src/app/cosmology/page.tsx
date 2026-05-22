"use client";
import { useLang, bi } from "@/lib/i18n";
import { SectionHead, Panel, Eyebrow } from "@/components/ui";
import { MODELS } from "@/data/cosmology";
import { SuspendedEarth } from "@/components/Diagrams";

export default function Cosmology() {
  const { lang } = useLang();
  const L = (en: string, zh: string) => (lang === "zh" ? zh : en);
  const myth = MODELS.filter((m) => m.kind === "myth");
  const rational = MODELS.filter((m) => m.kind === "rational");

  return (
    <div className="mx-auto max-w-[1500px] px-4 lg:px-8 pt-14">
      <SectionHead
        eyebrow={bi("SYSTEM 08 / COSMOLOGY & UNIVERSE MODELS", "系统 08 / 宇宙论与宇宙模型", lang)}
        title={bi("Two ways to hold the sky", "把握天空的两种方式")}
        lede={bi(
          "Every culture builds a cosmos. The question is what kind of object it is. A mythic cosmos has a biography — a story of gods and battles. A rational cosmos has a mechanism — a structure of causes you could, in principle, be wrong about. Watch the same sky pass from one to the other.",
          "每种文化都建造一个宇宙。问题在于它是哪一类对象。神话宇宙拥有一部传记——一个关于诸神与战斗的故事。理性宇宙拥有一套机制——一种你原则上可能弄错的因果结构。看同一片天空从前者过渡到后者。",
        )}
      />

      <section className="mt-10 grid lg:grid-cols-2 gap-8">
        <div>
          <div className="eyebrow text-rouge mb-3">{bi("MYTHIC COSMOS", "神话宇宙", lang)}</div>
          <div className="space-y-4">
            {myth.map((m) => (
              <article key={m.id} className="panel rounded-md p-5" style={{ borderColor: "rgba(194,85,63,0.3)" }}>
                <div className="flex items-baseline justify-between gap-3">
                  <div className="h-display text-xl text-parch">{L(m.name_en, m.name_zh)}</div>
                  <div className="mono text-[10px] uppercase tracking-widest text-rouge">{L(m.author_en, m.author_zh)}</div>
                </div>
                <p className="mt-2 text-[13.5px] text-ink-dim font-serif leading-relaxed">{L(m.body_en, m.body_zh)}</p>
              </article>
            ))}
          </div>
        </div>
        <div>
          <div className="eyebrow mb-3">{bi("RATIONAL COSMOS", "理性宇宙", lang)}</div>
          <div className="space-y-4">
            {rational.map((m) => (
              <article key={m.id} className="panel rounded-md p-5 panel-glow">
                <div className="flex items-baseline justify-between gap-3">
                  <div className="h-display text-xl text-parch">{L(m.name_en, m.name_zh)}</div>
                  <div className="mono text-[10px] uppercase tracking-widest text-teal">{L(m.author_en, m.author_zh)}</div>
                </div>
                <p className="mt-2 text-[13.5px] text-ink-dim font-serif leading-relaxed">{L(m.body_en, m.body_zh)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-12">
        <Panel code="08.G" title={bi("ANAXIMANDER'S COSMOS · GOVERNED BY SYMMETRY", "阿那克西曼德的宇宙 · 由对称支配", lang)} glow="gold">
          <SuspendedEarth />
          <p className="mt-3 text-[14px] text-ink-dim font-serif leading-relaxed max-w-2xl mx-auto text-center">
            {bi(
              "The first cosmos that needs no support and no story. The Earth stays put because it is equidistant from everything — it has no reason to move in any direction. Reason, not myth, holds up the world.",
              "第一个无需支撑、也无需故事的宇宙。大地保持不动，因为它与万物等距——它没有理由朝任何方向移动。是理性、而非神话，托起了世界。",
            )}
          </p>
        </Panel>
      </section>
    </div>
  );
}
