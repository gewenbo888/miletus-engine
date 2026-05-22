"use client";
import { PhilosopherPage } from "@/components/PhilosopherPage";
import { PHILOSOPHERS } from "@/data/philosophers";
import { SuspendedEarth } from "@/components/Diagrams";
import { useLang, bi } from "@/lib/i18n";

export default function Anaximander() {
  const { lang } = useLang();
  const p = PHILOSOPHERS.find((x) => x.id === "anaximander")!;
  return <PhilosopherPage p={p} eyebrow={bi("SYSTEM 04 / ANAXIMANDER", "系统 04 / 阿那克西曼德", lang)} diagram={<SuspendedEarth />} />;
}
