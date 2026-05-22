"use client";
import { useLang, bi } from "@/lib/i18n";
import { SectionHead, Eyebrow } from "@/components/ui";
import { ERAS } from "@/data/timeline";

export default function Timeline() {
  const { lang } = useLang();
  const L = (en: string, zh: string) => (lang === "zh" ? zh : en);

  return (
    <div className="mx-auto max-w-[1500px] px-4 lg:px-8 pt-14">
      <SectionHead
        eyebrow={bi("SYSTEM 09 / SCIENCE EVOLUTION TIMELINE", "系统 09 / 科学演化时间线", lang)}
        title={bi("One current, eight eras", "一道电流，八个时代")}
        lede={bi(
          "The Milesian spark never went out — it was relayed. From Babylonian tablets to Greek proof, through the House of Wisdom, into the Scientific Revolution, the industrial engine, the silicon chip, and now the reasoning machine. The same wager runs the whole length: that nature is intelligible, and inquiry compounds.",
          "米利都的火花从未熄灭——它被接力传递。从巴比伦泥板到希腊证明，经由智慧宫，进入科学革命、工业引擎、硅芯片，直到如今的推理机器。同一个赌注贯穿始终：自然可被理解，而探究会复利。",
        )}
      />

      <section className="mt-12 relative">
        {/* central rail */}
        <div className="absolute left-[18px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/0 via-teal/40 to-cyan/0 md:-translate-x-1/2" />
        <div className="space-y-10">
          {ERAS.map((era, i) => {
            const left = i % 2 === 0;
            return (
              <div key={era.id} className="relative md:grid md:grid-cols-2 md:gap-10 items-start">
                {/* node */}
                <div className="absolute left-[18px] md:left-1/2 top-2 -translate-x-1/2 z-10">
                  <span className="block h-3.5 w-3.5 rounded-full ring-4 ring-abyss" style={{ background: era.hue }} />
                </div>

                <div className={left ? "md:pr-10 md:text-right pl-10 md:pl-0" : "md:col-start-2 md:pl-10 pl-10"}>
                  <div className="panel rounded-md p-5 hover:panel-glow transition-shadow" style={{ borderColor: era.hue + "44" }}>
                    <div className="mono text-[10px] uppercase tracking-widest" style={{ color: era.hue }}>
                      {L(era.span_en, era.span_zh)}
                    </div>
                    <h3 className="h-display text-2xl text-parch mt-1">{L(era.title_en, era.title_zh)}</h3>
                    <p className="mt-2 text-[13.5px] text-ink-dim font-serif leading-relaxed">{L(era.body_en, era.body_zh)}</p>
                    <ul className={`mt-3 space-y-1.5 ${left ? "md:items-end" : ""}`}>
                      {era.events.map((e, j) => (
                        <li key={j} className={`flex gap-2 text-[12px] ${left ? "md:flex-row-reverse md:text-right" : ""}`}>
                          <span className="mono shrink-0" style={{ color: era.hue }}>{L(e.y_en, e.y_zh)}</span>
                          <span className="text-ink-mute font-serif">{L(e.t_en, e.t_zh)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-14 parchment rounded-md p-7">
        <div className="eyebrow">{bi("THE COMPOUNDING THESIS", "复利论题", lang)}</div>
        <p className="mt-3 h-display text-2xl md:text-3xl text-[#2a2418] leading-snug max-w-4xl">
          {bi(
            "Each era hands the next a denser substrate: more data, sharper instruments, better notation. Inquiry is the rare human activity that reliably accumulates. Two and a half millennia later, we are still spending the Milesian principal — with interest.",
            "每个时代都把更稠密的基底交给下一个：更多数据、更利的仪器、更佳的记法。探究是人类罕有的、能可靠累积的活动。两千五百年后，我们仍在花用米利都的本金——连本带息。",
          )}
        </p>
      </section>
    </div>
  );
}
