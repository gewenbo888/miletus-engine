"use client";
import { PhilosopherPage } from "@/components/PhilosopherPage";
import { PHILOSOPHERS } from "@/data/philosophers";
import { ThalesTheorem, EclipseDiagram } from "@/components/Diagrams";
import { Panel } from "@/components/ui";
import { useLang, bi } from "@/lib/i18n";

export default function Thales() {
  const { lang } = useLang();
  const p = PHILOSOPHERS.find((x) => x.id === "thales")!;
  return (
    <>
      <PhilosopherPage p={p} eyebrow={bi("SYSTEM 03 / THALES", "系统 03 / 泰勒斯", lang)} diagram={<ThalesTheorem />} />
      <div className="mx-auto max-w-[1500px] px-4 lg:px-8 mt-10">
        <Panel code="03.E" title={bi("ECLIPSE GEOMETRY · THE SKY MADE COMPUTABLE", "日食几何 · 天空成为可计算之物", lang)} glow="teal">
          <EclipseDiagram />
          <p className="mt-3 text-[14px] text-ink-dim font-serif leading-relaxed max-w-2xl mx-auto text-center">
            {bi(
              "Whether or not Thales truly predicted the eclipse of 585 BCE, the legend encodes the real revolution: the heavens are not omens to be feared but periods to be computed. Prophecy becomes forecast.",
              "无论泰勒斯是否真的预言了公元前 585 年的日食，这个传说都编码了真正的革命：天象不是令人畏惧的征兆，而是可被计算的周期。预言成为预报。",
            )}
          </p>
        </Panel>
      </div>
    </>
  );
}
