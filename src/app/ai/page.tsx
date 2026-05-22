"use client";
import { useLang, bi } from "@/lib/i18n";
import { SectionHead, Panel, Eyebrow } from "@/components/ui";
import { AI_QUESTIONS, PERSONAS } from "@/data/ai";
import { META_TERMS } from "@/data/technology";

export default function AIPage() {
  const { lang } = useLang();
  const L = (en: string, zh: string) => (lang === "zh" ? zh : en);

  return (
    <div className="mx-auto max-w-[1500px] px-4 lg:px-8 pt-14">
      <SectionHead
        eyebrow={bi("SYSTEM 10 / AI & FUTURE REASONING", "系统 10 / AI 与未来推理", lang)}
        title={bi("The question turns back", "问题回转")}
        lede={bi(
          "Thales asked whether nature could be reasoned about. Twenty-six centuries later, we have built reasoners that are not human — models that propose hypotheses, prove theorems, and design molecules. Are they the heirs of the Milesian wager, or the first thing it never accounted for: prediction without comprehension?",
          "泰勒斯问，自然是否可被推理。二十六个世纪后，我们造出了非人的推理者——提出假说、证明定理、设计分子的模型。它们是米利都赌注的继承者，还是它从未料及的头一桩事：没有领悟的预测？",
        )}
      />

      {/* recursive meta-model */}
      <section className="mt-10">
        <Panel code="10.A" title={bi("THE RECURSIVE ENGINE · ACROSS ALL ERAS", "递归引擎 · 贯穿所有时代", lang)} glow="gold">
          <p className="text-[14px] text-ink-dim font-serif leading-relaxed max-w-3xl">
            {bi(
              "The same loop runs in every era, only faster: trade funds inquiry → inquiry breeds technology → technology widens trade. Ancient Ionia, the industrial lab, the silicon fab, the data centre — each is one turn of a single recursive engine. AI is the loop learning to turn itself.",
              "同一个回路在每个时代运转，只是更快：贸易资助探究 → 探究孕育技术 → 技术拓宽贸易。古代爱奥尼亚、工业实验室、硅晶圆厂、数据中心——每一个都是同一递归引擎的一次旋转。AI 是这回路学会自我旋转。",
            )}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 mono text-[11px] uppercase tracking-widest">
            <span className="text-goldlt">{bi("CIVILIZATION", "文明", lang)}</span>
            <span className="text-ink-mute">=</span>
            {META_TERMS.map((m, i) => (
              <span key={m.en} className="flex items-center gap-3">
                {i > 0 && <span className="text-teal">+</span>}
                <span className="text-ink-dim">{L(m.en, m.zh)}</span>
              </span>
            ))}
          </div>
        </Panel>
      </section>

      {/* the questions — two readings each */}
      <section className="mt-10 space-y-5">
        {AI_QUESTIONS.map((q, i) => (
          <div key={i} className="panel rounded-md p-5">
            <div className="flex items-start gap-3">
              <span className="mono text-[11px] text-teal mt-1">Q{i + 1}</span>
              <h3 className="h-display text-2xl text-parch">{L(q.q_en, q.q_zh)}</h3>
            </div>
            <div className="mt-4 grid md:grid-cols-2 gap-4">
              <div className="rounded-md p-4 border border-teal/25 bg-teal/[0.04]">
                <Eyebrow>{bi("CONTINUATION", "延续", lang)}</Eyebrow>
                <p className="mt-2 text-[13.5px] text-ink-dim font-serif leading-relaxed">{L(q.cont_en, q.cont_zh)}</p>
              </div>
              <div className="rounded-md p-4 border border-rouge/30 bg-rouge/[0.05]">
                <Eyebrow className="!text-rouge">{bi("RUPTURE", "断裂", lang)}</Eyebrow>
                <p className="mt-2 text-[13.5px] text-ink-dim font-serif leading-relaxed">{L(q.rupture_en, q.rupture_zh)}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* AI personas */}
      <section className="mt-12">
        <SectionHead
          eyebrow={bi("THE INTERPRETIVE LAYER · SIX VOICES", "诠释层 · 六种声音", lang)}
          title={bi("How this engine reasons", "这台引擎如何推理")}
          lede={bi(
            "The platform reads the birth of science through six lenses at once — and refuses the lazy 'Greek miracle.' The spark was a network event: inherited data meeting a new standard of argument.",
            "本平台同时以六种透镜阅读科学的诞生——并拒斥懒惰的『希腊奇迹』。火花是一桩网络事件：承继的数据，遇上一种新的论证标准。",
          )}
        />
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PERSONAS.map((p) => (
            <article key={p.id} className="panel rounded-md p-5">
              <div className="eyebrow">{L(p.role_en, p.role_zh)}</div>
              <p className="mt-2 text-[13.5px] text-ink-dim font-serif leading-relaxed">{L(p.voice_en, p.voice_zh)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 parchment rounded-md p-7">
        <div className="eyebrow">{bi("THE OPEN QUESTION", "悬而未决之问", lang)}</div>
        <p className="mt-3 h-display text-2xl md:text-3xl text-[#2a2418] leading-snug max-w-4xl">
          {bi(
            "If machines come to predict the world without anyone understanding how, we will have inverted the Milesian bargain — power over nature, purchased by giving up the very intelligibility that started the search. Whether that is the next step of reason or its quiet end is the question this engine leaves open.",
            "倘若机器终将在无人理解其如何运作的情况下预测世界，我们便反转了米利都的契约——对自然的力量，以放弃那开启探索的『可理解性』本身为代价换来。这究竟是理性的下一步、还是它悄然的终结，是这台引擎留下的开放之问。",
          )}
        </p>
      </section>
    </div>
  );
}
