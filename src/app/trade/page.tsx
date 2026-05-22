"use client";
import { useLang, bi } from "@/lib/i18n";
import { SectionHead, Panel, Eyebrow } from "@/components/ui";
import { MediterraneanMap } from "@/components/MediterraneanMap";
import { CONTRIBUTORS } from "@/data/trade";

export default function Trade() {
  const { lang } = useLang();
  const L = (en: string, zh: string) => (lang === "zh" ? zh : en);

  return (
    <div className="mx-auto max-w-[1500px] px-4 lg:px-8 pt-14">
      <SectionHead
        eyebrow={bi("SYSTEM 07 / TRADE, PORTS & KNOWLEDGE NETWORKS", "系统 07 / 贸易、港口与知识网络", lang)}
        title={bi("Civilization as a network", "文明作为网络")}
        lede={bi(
          "Refuse the lone-genius story. The Ionian spark was a node lighting up in a dense graph: Phoenician letters, Egyptian geometry, Babylonian sky-tables, Lydian coin, Persian roads. Knowledge is not produced so much as it is exchanged, recombined, and translated under the pressure of trade.",
          "拒斥孤胆天才的故事。爱奥尼亚的火花，是一张稠密图中被点亮的节点：腓尼基字母、埃及几何、巴比伦天文表、吕底亚铸币、波斯御道。知识与其说被生产，不如说在贸易的压力下被交换、重组与翻译。",
        )}
      />

      <section className="mt-10 grid lg:grid-cols-[1.5fr_1fr] gap-8">
        <Panel code="07.A" title={bi("MARITIME EXCHANGE MAP · HOVER A PORT", "海上交换地图 · 悬停一处港口", lang)} glow="teal">
          <MediterraneanMap />
        </Panel>
        <div className="space-y-4">
          <div className="panel rounded-md p-4">
            <Eyebrow>{bi("THE NETWORK EFFECT", "网络效应", lang)}</Eyebrow>
            <p className="mt-2 text-[13.5px] text-ink-dim font-serif leading-relaxed">
              {bi(
                "Each civilization contributed one irreplaceable abstraction. None alone is science; their collision is. Miletus' genius was position — close enough to all of them to be forced to reconcile their contradictions.",
                "每个文明都贡献了一种不可替代的抽象。单独任何一个都不是科学；它们的碰撞才是。米利都的天才在于位置——离它们都足够近，以至于被迫调和它们的矛盾。",
              )}
            </p>
          </div>
          <div className="panel rounded-md p-4">
            <Eyebrow>{bi("WHAT TRAVELLED THE ROUTES", "在航线上旅行的是什么", lang)}</Eyebrow>
            <ul className="mt-2 space-y-1.5 text-[13px] text-ink-dim font-serif">
              {[["Letters","字母"],["Numbers","数字"],["Calendars","历法"],["Star-tables","星表"],["Coined value","铸币价值"],["Survey methods","测量法"]].map(([en,zh]) => (
                <li key={en} className="flex items-center gap-2"><span className="text-teal mono">·</span>{bi(en,zh,lang)}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-8 grid md:grid-cols-2 lg:grid-cols-5 gap-4">
        {CONTRIBUTORS.map((c) => (
          <article key={c.id} className="panel rounded-md p-4">
            <div className="h-1.5 w-10 rounded-full mb-3" style={{ background: c.hue }} />
            <div className="h-display text-lg text-parch">{L(c.name_en, c.name_zh)}</div>
            <ul className="mt-2 space-y-1.5">
              {(lang === "zh" ? c.gave_zh : c.gave_en).map((g, i) => (
                <li key={i} className="text-[12.5px] text-ink-dim font-serif leading-snug flex gap-2">
                  <span style={{ color: c.hue }} className="mono">›</span>{g}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </div>
  );
}
