"use client";
import { useLang, bi } from "@/lib/i18n";
import { SectionHead, Panel, Eyebrow } from "@/components/ui";
import { TECHS } from "@/data/technology";

export default function Technology() {
  const { lang } = useLang();
  const L = (en: string, zh: string) => (lang === "zh" ? zh : en);

  return (
    <div className="mx-auto max-w-[1500px] px-4 lg:px-8 pt-14">
      <SectionHead
        eyebrow={bi("SYSTEM 06 / TECHNOLOGY ORIGINS", "系统 06 / 技术起源", lang)}
        title={bi("Practice rehearses theory", "实践预演理论")}
        lede={bi(
          "Abstract science did not descend from the sky. It was rehearsed, for millennia, in workshops and on decks. Every furnace is a chemistry experiment; every voyage, applied astronomy; every machine, a frozen theorem. The Milesians named what their hands already knew.",
          "抽象科学并非自天而降。它在作坊里、甲板上被预演了数千年。每一座炉子都是一场化学实验；每一次航行都是应用天文学；每一台机械都是凝固的定理。米利都人为双手早已知晓之物命名。",
        )}
      />

      {/* dependency chain */}
      <section className="mt-10">
        <Panel code="06.A" title={bi("THE LADDER · PRACTICAL → ABSTRACT", "阶梯 · 实用 → 抽象", lang)} glow="teal">
          <div className="flex flex-wrap items-center gap-2">
            {TECHS.map((tx, i) => (
              <span key={tx.id} className="flex items-center gap-2">
                {i > 0 && <span className="text-teal/50 mono">→</span>}
                <span className="mono text-[11px] uppercase tracking-wide px-2.5 py-1 rounded-sm border border-teal/25 text-ink-dim">
                  <span className="text-goldlt mr-1.5">{tx.glyph}</span>{L(tx.name_en, tx.name_zh)}
                </span>
              </span>
            ))}
          </div>
        </Panel>
      </section>

      <section className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {TECHS.map((tx, i) => (
          <article key={tx.id} className="panel rounded-md p-5 hover:panel-glow transition-shadow">
            <div className="flex items-center gap-3">
              <span className="h-10 w-10 rounded-full grid place-items-center text-xl text-goldlt ring-1 ring-gold/40 bg-gold/5">{tx.glyph}</span>
              <div>
                <div className="h-display text-xl text-parch">{L(tx.name_en, tx.name_zh)}</div>
                <div className="mono text-[10px] uppercase tracking-widest text-teal">{bi("enables", "使能", lang)} · {L(tx.enabled_en, tx.enabled_zh)}</div>
              </div>
            </div>
            <p className="mt-3 text-[13.5px] text-ink-dim font-serif leading-relaxed">{L(tx.body_en, tx.body_zh)}</p>
          </article>
        ))}
      </section>

      <section className="mt-10 parchment rounded-md p-7">
        <div className="eyebrow">{bi("THE KNOW-HOW → KNOW-WHY THRESHOLD", "『知其然』→『知其所以然』的阈值", lang)}</div>
        <p className="mt-3 h-display text-2xl md:text-3xl text-[#2a2418] leading-snug max-w-4xl">
          {bi(
            "A culture can sail, smelt, and survey for a thousand years without asking why the methods work. The Milesian move was to treat technique as a question, not just a tool — to read the law off the device.",
            "一种文化可以航行、冶炼、测地一千年，却从不追问方法为何有效。米利都人的举动，是把技术当作一个问题、而不仅是工具——从器物上读出定律。",
          )}
        </p>
      </section>
    </div>
  );
}
