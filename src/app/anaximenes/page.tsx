"use client";
import { PhilosopherPage } from "@/components/PhilosopherPage";
import { PHILOSOPHERS } from "@/data/philosophers";
import { CondensationLadder } from "@/components/Diagrams";
import { useLang, bi } from "@/lib/i18n";

export default function Anaximenes() {
  const { lang } = useLang();
  const p = PHILOSOPHERS.find((x) => x.id === "anaximenes")!;
  return <PhilosopherPage p={p} eyebrow={bi("SYSTEM 05 / ANAXIMENES", "系统 05 / 阿那克西美尼", lang)} diagram={<CondensationLadder />} />;
}
