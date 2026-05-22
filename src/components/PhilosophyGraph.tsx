"use client";
import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { useLang } from "@/lib/i18n";

interface GNode { id: string; en: string; zh: string; group: string; r: number }
interface GLink { source: string; target: string; kind: string }

const NODES: GNode[] = [
  { id: "miletus", en: "Miletus", zh: "米利都", group: "place", r: 16 },
  { id: "thales", en: "Thales", zh: "泰勒斯", group: "milesian", r: 13 },
  { id: "anaximander", en: "Anaximander", zh: "阿那克西曼德", group: "milesian", r: 13 },
  { id: "anaximenes", en: "Anaximenes", zh: "阿那克西美尼", group: "milesian", r: 13 },
  { id: "babylon", en: "Babylonian astronomy", zh: "巴比伦天文学", group: "source", r: 11 },
  { id: "egypt", en: "Egyptian geometry", zh: "埃及几何", group: "source", r: 11 },
  { id: "phoenicia", en: "Phoenician alphabet", zh: "腓尼基字母", group: "source", r: 10 },
  { id: "pythagoras", en: "Pythagoras", zh: "毕达哥拉斯", group: "heir", r: 11 },
  { id: "heraclitus", en: "Heraclitus", zh: "赫拉克利特", group: "heir", r: 10 },
  { id: "parmenides", en: "Parmenides", zh: "巴门尼德", group: "heir", r: 10 },
  { id: "democritus", en: "Democritus (atoms)", zh: "德谟克利特（原子）", group: "heir", r: 11 },
  { id: "aristotle", en: "Aristotle", zh: "亚里士多德", group: "heir", r: 12 },
  { id: "euclid", en: "Euclid", zh: "欧几里得", group: "heir", r: 11 },
];

const LINKS: GLink[] = [
  { source: "babylon", target: "thales", kind: "data" },
  { source: "egypt", target: "thales", kind: "data" },
  { source: "phoenicia", target: "miletus", kind: "data" },
  { source: "miletus", target: "thales", kind: "home" },
  { source: "miletus", target: "anaximander", kind: "home" },
  { source: "miletus", target: "anaximenes", kind: "home" },
  { source: "thales", target: "anaximander", kind: "teach" },
  { source: "anaximander", target: "anaximenes", kind: "teach" },
  { source: "thales", target: "pythagoras", kind: "influence" },
  { source: "anaximenes", target: "heraclitus", kind: "influence" },
  { source: "anaximander", target: "parmenides", kind: "influence" },
  { source: "anaximenes", target: "democritus", kind: "influence" },
  { source: "thales", target: "aristotle", kind: "influence" },
  { source: "egypt", target: "euclid", kind: "influence" },
  { source: "pythagoras", target: "euclid", kind: "influence" },
];

const GCOLOR: Record<string, string> = {
  place: "#e6c071", milesian: "#5fd4c4", source: "#c9a24b", heir: "#8a7bd8",
};

export function PhilosophyGraph({ height = 560 }: { height?: number }) {
  const ref = useRef<SVGSVGElement | null>(null);
  const { lang } = useLang();

  useEffect(() => {
    const svg = d3.select(ref.current);
    if (!svg.node()) return;
    const W = ref.current?.parentElement?.clientWidth || 900;
    const H = height;
    svg.attr("viewBox", `0 0 ${W} ${H}`);
    svg.selectAll("*").remove();

    const nodes = NODES.map((n) => ({ ...n }));
    const links = LINKS.map((l) => ({ ...l }));
    const g = svg.append("g");

    svg.call(d3.zoom<SVGSVGElement, unknown>().scaleExtent([0.5, 2.5]).on("zoom", (e) => {
      g.attr("transform", e.transform.toString());
    }) as any);

    const sim = d3.forceSimulation(nodes as any)
      .force("link", d3.forceLink(links as any).id((d: any) => d.id).distance(95).strength(0.4))
      .force("charge", d3.forceManyBody().strength(-340))
      .force("center", d3.forceCenter(W / 2, H / 2))
      .force("collide", d3.forceCollide().radius((d: any) => d.r + 16));

    const link = g.append("g").selectAll("line").data(links).enter().append("line")
      .attr("stroke", (d: any) => d.kind === "data" ? "#c9a24b" : d.kind === "teach" ? "#5fd4c4" : d.kind === "home" ? "#e6c071" : "#8a7bd8")
      .attr("stroke-opacity", (d: any) => d.kind === "teach" || d.kind === "home" ? 0.7 : 0.35)
      .attr("stroke-width", (d: any) => d.kind === "teach" ? 1.8 : 1)
      .attr("stroke-dasharray", (d: any) => d.kind === "data" ? "3 3" : "0");

    const node = g.append("g").selectAll<SVGGElement, GNode>("g").data(nodes).enter().append("g")
      .call(d3.drag<SVGGElement, GNode>()
        .on("start", (e, d: any) => { if (!e.active) sim.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y; })
        .on("drag", (e, d: any) => { d.fx = e.x; d.fy = e.y; })
        .on("end", (e, d: any) => { if (!e.active) sim.alphaTarget(0); d.fx = null; d.fy = null; }));

    node.append("circle")
      .attr("r", (d: any) => d.r)
      .attr("fill", (d: any) => GCOLOR[d.group] + "22")
      .attr("stroke", (d: any) => GCOLOR[d.group])
      .attr("stroke-width", (d: any) => d.group === "milesian" ? 2 : 1);

    node.append("text")
      .text((d: any) => lang === "zh" ? d.zh : d.en)
      .attr("dx", (d: any) => d.r + 6).attr("dy", 4)
      .attr("font-size", 11).attr("font-family", "JetBrains Mono")
      .attr("fill", "#cfe0ea");

    sim.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x).attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x).attr("y2", (d: any) => d.target.y);
      node.attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });
    return () => { sim.stop(); };
  }, [height, lang]);

  return (
    <div className="relative">
      <svg ref={ref} className="w-full" style={{ height }} />
      <div className="absolute top-2 left-2 panel rounded-sm p-2 mono text-[9px] space-y-1">
        {[["place","Place / 地"],["source","Inherited data / 承继数据"],["milesian","Milesians / 米利都"],["heir","Heirs / 后继者"]].map(([k,l]) => (
          <div key={k} className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: GCOLOR[k] }} />
            <span className="text-ink-dim uppercase tracking-widest">{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
