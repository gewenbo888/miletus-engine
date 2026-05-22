"use client";
import { useLang, bi } from "@/lib/i18n";
import { SectionHead, Panel, Eyebrow } from "@/components/ui";
import { PhilosophyGraph } from "@/components/PhilosophyGraph";
import { MYTHOS_LOGOS } from "@/data/cosmology";

export default function Rational() {
  const { lang } = useLang();
  const L = (en: string, zh: string) => (lang === "zh" ? zh : en);

  return (
    <div className="mx-auto max-w-[1500px] px-4 lg:px-8 pt-14">
      <SectionHead
        eyebrow={bi("SYSTEM 02 / THE BIRTH OF RATIONAL THOUGHT", "系统 02 / 理性思想的诞生", lang)}
        title={bi("Mythos · Logos", "神话 · 逻各斯")}
        lede={bi(
          "The Milesian revolution was not the discovery of new facts. It was the invention of a new standard for what an explanation must be. Mythos answers 'who did this and why were they angry?' Logos answers 'what principle makes this necessary, and how could we be wrong?'",
          "米利都革命并非新事实的发现，而是为『一个解释必须是什么』发明了新标准。神话回答『是谁做的，他们为何愤怒？』逻各斯回答『什么原理使之成为必然，我们又可能在哪里出错？』",
        )}
      />

      {/* contrast table */}
      <section className="mt-10 panel rounded-md overflow-hidden">
        <div className="grid grid-cols-[1fr_1.4fr_1.4fr] mono text-[10px] uppercase tracking-widest text-ink-mute border-b border-teal/15">
          <div className="p-3">{bi("AXIS", "维度", lang)}</div>
          <div className="p-3 text-rouge border-l border-teal/10">{bi("MYTHOS", "神话", lang)}</div>
          <div className="p-3 text-teal border-l border-teal/10">{bi("LOGOS", "逻各斯", lang)}</div>
        </div>
        {MYTHOS_LOGOS.map((r, i) => (
          <div key={i} className="grid grid-cols-[1fr_1.4fr_1.4fr] border-b border-teal/8 last:border-0 hover:bg-sea2/40">
            <div className="p-3 text-[13px] text-ink-dim font-serif">{L(r.axis_en, r.axis_zh)}</div>
            <div className="p-3 text-[13px] text-ink-dim font-serif border-l border-teal/10">{L(r.myth_en, r.myth_zh)}</div>
            <div className="p-3 text-[13px] text-parch font-serif border-l border-teal/10">{L(r.logos_en, r.logos_zh)}</div>
          </div>
        ))}
      </section>

      {/* the three moves */}
      <section className="mt-10 grid md:grid-cols-3 gap-4">
        {[
          ["UNIVERSAL PRINCIPLE", "普遍原理", "Seek one cause behind many appearances — the archē.", "在众多表象背后寻求单一原因——本原。"],
          ["CAUSALITY", "因果性", "Bind events by 'because', not by narrative sequence.", "以『因为』而非叙事顺序联结事件。"],
          ["PHYSICAL LAW", "物理法则", "Hold that the same rule binds gods, kings, and stones alike.", "主张同一规则同样约束诸神、君王与石头。"],
        ].map(([en, zh, den, dzh]) => (
          <Panel key={en} title={L(en, zh)} glow="teal">
            <p className="text-[14px] text-ink-dim font-serif leading-relaxed">{L(den, dzh)}</p>
          </Panel>
        ))}
      </section>

      {/* lineage graph */}
      <section className="mt-12">
        <SectionHead
          eyebrow={bi("LINEAGE · INHERITANCE & DESCENT", "谱系 · 承继与后裔", lang)}
          title={bi("The web of reason", "理性之网")}
          lede={bi(
            "Drag the nodes. Gold dashed lines are inherited data from older civilizations; teal lines are the Milesian teacher-pupil chain; violet lines are the heirs who carried the method into mathematics, atoms, and logic.",
            "拖动节点。金色虚线是承继自更古老文明的数据；青色线是米利都师徒链；紫色线是把方法带入数学、原子与逻辑的后继者。",
          )}
        />
        <div className="mt-8">
          <Panel code="02.G" title={bi("PHILOSOPHY RELATIONSHIP GRAPH", "哲学关系图谱", lang)} glow="teal">
            <PhilosophyGraph height={560} />
          </Panel>
        </div>
      </section>

      <section className="mt-10 parchment rounded-md p-7">
        <div className="eyebrow">{bi("THE DECISIVE INVENTION", "决定性的发明", lang)}</div>
        <p className="mt-3 h-display text-2xl md:text-3xl text-[#2a2418] leading-snug max-w-4xl">
          {bi(
            "Once error became a refuted hypothesis rather than an impiety, knowledge could improve. That single reframing — mistakes as progress — is the engine under every page that follows.",
            "一旦错误成为被反驳的假说、而非不敬之罪，知识便能改进。这一次重构——把错误视为进步——正是此后每一页之下的引擎。",
          )}
        </p>
      </section>
    </div>
  );
}
