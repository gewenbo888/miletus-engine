"use client";
import Link from "next/link";
import { useT, useLang, bi } from "@/lib/i18n";
import { Eyebrow, SectionHead, Panel, Stat } from "@/components/ui";
import { MediterraneanMap } from "@/components/MediterraneanMap";

export default function Home() {
  const t = useT();
  const { lang } = useLang();

  return (
    <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
      {/* HERO */}
      <section className="relative pt-16 pb-20 grid lg:grid-cols-[1.25fr_1fr] gap-12 items-end">
        <div>
          <Eyebrow>{t("thesis_kicker")}</Eyebrow>
          <h1 className="h-display text-5xl md:text-7xl lg:text-[5.4rem] text-parch mt-4 leading-[0.98]">
            {bi("From ", "从", lang)}
            <span className="h-italic text-goldlt">{bi("Myth", "神话", lang)}</span>
            {bi(" to ", " 到 ", lang)}
            <span className="h-italic text-teal">{bi("Logos", "逻各斯", lang)}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-ink-dim font-serif text-[16px] md:text-[17px] leading-relaxed">
            {bi(
              "On a windblown harbour of Ionia, twenty-six centuries ago, a handful of merchants' sons asked a question that had never been asked aloud: what if nature runs not on the will of gods, but on principles a human mind can discover? The Miletus Engine reconstructs that turn — and traces its current all the way to the age of machine reasoning.",
              "二十六个世纪前，在爱奥尼亚一处风急的港湾，几个商人之子问出了一个从未被大声问出的问题：倘若自然并非依神意运转，而是依循人脑可以发现的原理呢？米利都引擎重建这一转折——并把它的电流一路追踪到机器推理的时代。",
            )}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/rational" className="px-5 py-2.5 border border-teal/60 text-teal mono text-[11px] uppercase tracking-widest hover:bg-teal/10 transition-colors">
              {bi("MYTHOS VS LOGOS", "神话 vs 逻各斯", lang)} →
            </Link>
            <Link href="/thales" className="px-5 py-2.5 border border-gold/40 text-goldlt mono text-[11px] uppercase tracking-widest hover:bg-gold/10 transition-colors">
              {bi("BEGIN WITH THALES", "从泰勒斯开始", lang)} →
            </Link>
            <Link href="/timeline" className="px-5 py-2.5 border border-ink-faint text-ink-dim mono text-[11px] uppercase tracking-widest hover:text-ink hover:border-ink-mute transition-colors">
              {bi("THE LONG ARC", "漫长的弧线", lang)} ↗
            </Link>
          </div>
        </div>

        {/* thesis card */}
        <div className="parchment rounded-md p-6 lg:p-7 shadow-gold">
          <div className="eyebrow">{bi("FINAL THESIS", "终极论题", lang)}</div>
          <p className="mt-3 h-display text-2xl md:text-[1.7rem] leading-snug text-[#2a2418]">
            {bi(
              "Science began when humans first believed that nature itself was intelligible.",
              "当人类第一次相信自然本身可被理解时，科学便开始了。",
            )}
          </p>
          <div className="rule-gold my-4 opacity-60" />
          <p className="text-[13px] leading-relaxed text-[#4a4030] font-serif">
            {bi(
              "Not that they had the right answers — they did not. But that reality could be approached by observation, reasoning, abstraction, and universal principle rather than only by myth and divine narrative.",
              "并非他们拥有正确答案——他们没有。而在于：现实可以经由观察、推理、抽象与普遍原理来接近，而不只靠神话与神圣叙事。",
            )}
          </p>
        </div>
      </section>

      {/* META MODEL strip */}
      <section className="py-6 border-y border-teal/15">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mono text-[11px] uppercase tracking-widest">
          <span className="text-goldlt">{bi("TECHNOLOGICAL CIVILIZATION", "技术文明", lang)}</span>
          <span className="text-ink-mute">=</span>
          {["Trade", "Abstraction", "Mathematics", "Navigation", "Writing", "Energy", "Observation", "Inquiry"].map((m, i) => (
            <span key={m} className="flex items-center gap-3">
              {i > 0 && <span className="text-teal">+</span>}
              <span className="text-ink-dim">{bi(m, ["贸易","抽象","数学","导航","书写","能量","观察","探究"][i], lang)}</span>
            </span>
          ))}
        </div>
      </section>

      {/* MILETUS & IONIA ENGINE */}
      <section className="pt-16">
        <SectionHead
          eyebrow={bi("SYSTEM 01 / MILETUS & IONIA", "系统 01 / 米利都与爱奥尼亚", lang)}
          title={bi("Why the spark caught here", "为何火花在此点燃")}
          lede={bi(
            "Miletus was not the largest or holiest city of its world — it was the best-connected. Sitting where Greek shipping, Lydian gold, Egyptian survey, Phoenician letters, and Babylonian sky-records all converged, it was a switchboard of civilizations. Abstract thought is, in part, a network effect.",
            "米利都既非其世界中最大、也非最神圣的城市——它是连接最广的。它坐落于希腊航运、吕底亚黄金、埃及测量、腓尼基字母与巴比伦天文记录的交汇处，是诸文明的总机。抽象思维，在一定程度上，是一种网络效应。",
          )}
        />
        <div className="mt-8 grid lg:grid-cols-[1.4fr_1fr] gap-8">
          <Panel code="01.A" title={bi("EASTERN MEDITERRANEAN · KNOWLEDGE EXCHANGE", "东地中海 · 知识交换", lang)} glow="teal">
            <MediterraneanMap />
          </Panel>
          <div className="space-y-4">
            <Stat label={bi("FOUNDING QUESTION", "奠基之问", lang)} value={bi("What is the archē?", "何为本原？", lang)} sub={bi("the single originating principle", "唯一的本源原理", lang)} accent="gold" />
            <Stat label={bi("THE MILESIAN THREE", "米利都三子", lang)} value="3" sub={bi("Thales · Anaximander · Anaximenes", "泰勒斯 · 阿那克西曼德 · 阿那克西美尼", lang)} accent="teal" />
            <Stat label={bi("CIVILIZATIONS WIRED IN", "接入的文明", lang)} value="5" sub={bi("Greek · Phoenician · Egyptian · Babylonian · Persian", "希腊 · 腓尼基 · 埃及 · 巴比伦 · 波斯", lang)} accent="violet" />
            <div className="panel rounded-md p-4">
              <Eyebrow>{bi("THE COASTAL HYPOTHESIS", "海岸假说", lang)}</Eyebrow>
              <p className="mt-2 text-[13px] text-ink-dim font-serif leading-relaxed">
                {bi(
                  "Trade forces translation — of weights, calendars, gods, and claims. A merchant who must reconcile a Babylonian date with an Egyptian one learns that no single tradition owns the truth. Doubt, the precondition of inquiry, is a side-effect of commerce.",
                  "贸易迫使翻译——度量、历法、神祇与主张的翻译。一个必须把巴比伦的日期与埃及的日期相调和的商人，会懂得没有任何单一传统独占真理。怀疑，这探究的前提，是商业的副产品。",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SYSTEM INDEX */}
      <section className="pt-20">
        <SectionHead
          eyebrow={bi("INDEX · TEN SYSTEMS", "索引 · 十大系统", lang)}
          title={bi("Descend the engine", "进入引擎")}
          lede={bi(
            "Ten interlocking systems, from a single harbour to the question AI now poses back to us. Enter anywhere.",
            "十个互锁的系统，从一处港湾直到 AI 如今回掷给我们的问题。任意进入。",
          )}
        />
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            ["02", "/rational", "Mythos vs Logos", "神话 vs 逻各斯", "The cognitive revolution itself: from narrated will to discoverable law.", "认知革命本身：从被叙述的意志到可发现的法则。"],
            ["03", "/thales", "Thales", "泰勒斯", "Water, eclipse, geometry — the first to demand a natural cause.", "水、日食、几何——第一个要求自然原因的人。"],
            ["04", "/anaximander", "Anaximander", "阿那克西曼德", "The apeiron, the suspended Earth, proto-evolution, the first map.", "阿派朗、悬浮的大地、原始演化、第一幅地图。"],
            ["05", "/anaximenes", "Anaximenes", "阿那克西美尼", "Air, condensation, rarefaction — quality reduced to quantity.", "气、凝聚、稀散——质还原为量。"],
            ["06", "/technology", "Technology Origins", "技术起源", "Fire to mechanics: how practice rehearsed every abstraction.", "从火到机械：实践如何预演每一种抽象。"],
            ["07", "/trade", "Trade & Networks", "贸易网络", "Civilization as an information-exchange network across the sea.", "文明作为一张跨海的信息交换网络。"],
            ["08", "/cosmology", "Cosmology", "宇宙模型", "Mythic cosmos vs rational cosmos, model by model.", "神话宇宙对阵理性宇宙，逐一比对。"],
            ["09", "/timeline", "Science Evolution", "科学演化", "Mythic civilizations → Miletus → … → the AI age.", "神话文明 → 米利都 → …… → AI 时代。"],
            ["10", "/ai", "AI & Future Reasoning", "AI 与未来推理", "Is machine reasoning the heir of Thales — or a rupture?", "机器推理是泰勒斯的继承者——还是断裂？"],
          ].map(([idx, href, en, zh, den, dzh]) => (
            <Link key={idx} href={href} className="group panel rounded-md p-5 hover:panel-glow transition-shadow">
              <div className="flex items-center gap-2 mono text-[10px] uppercase tracking-widest text-ink-mute">
                <span className="text-teal">{idx}</span>
                <span className="ml-auto text-teal opacity-0 group-hover:opacity-100 transition">→</span>
              </div>
              <div className="mt-1.5 h-display text-2xl text-parch">{bi(en, zh, lang)}</div>
              <p className="mt-2 text-[13px] text-ink-dim font-serif leading-relaxed">{bi(den, dzh, lang)}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* SOVEREIGN EXECUTION ENGINE */}
      <section className="pt-20">
        <SectionHead
          eyebrow={bi("SYSTEM 11 / SOVEREIGN INFRASTRUCTURE", "系统 11 / 主权执行基建", lang)}
          title={bi("Own the Logos stack", "把理性推演变成自有主权资产")}
          lede={bi(
            "Renting black-box platforms still costs solo builders 10% revenue tax, 20+ hours a week, and $2,214 in scattered subscriptions. After 29 days auditing 108 live MCP & x402 tools, start with the $9 Top-5 Starter Pack (save $86) or unlock All 106 Kits for $59 (save $2,155).",
            "租用黑盒平台每月仍会让独立构建者白白损失 10% 抽成、20 小时与 $2,214 分散订阅。经过 29 天实测 108 套在线 MCP 与 x402 工具，第 1 步先拿 $9 核心 5 件套 Starter Pack（省 $86），或直接解锁 All-106-Kit（$59 省 $2,155）。",
          )}
        />
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <a
            href="https://sovereign-ai.psyverse.fun/?src=miletus-engine&tier=starter#bundle-checkout"
            target="_blank"
            rel="noopener noreferrer"
            className="group panel rounded-md p-6 hover:panel-glow transition-shadow border border-gold/40"
          >
            <div className="mono text-[10px] uppercase tracking-widest text-goldlt">
              {bi("TOP-5 STARTER PACK · $9 VS $95 (SAVE $86)", "核心 5 件套 · $9 对比 $95（立省 $86）", lang)}
            </div>
            <div className="mt-2 h-display text-2xl text-parch group-hover:text-goldlt transition-colors">
              {bi("$9 Top-5 Starter Pack (ZIP)", "Sovereign AI 核心 5 件套 ($9)", lang)}
            </div>
            <p className="mt-2 text-[13px] text-ink-dim font-serif leading-relaxed">
              {bi(
                "CacheMint + TokenMargin + PayRail + ShipGuard + SkillGuard MIT source kits with instant 5-chain USDC/USDT, PayPal & QR delivery.",
                "打包 CacheMint + TokenMargin + PayRail + ShipGuard + SkillGuard 生产源码，支持 5 链 USDC/USDT、PayPal 与微信 ¥65 秒发。",
              )}
            </p>
            <div className="mt-4 mono text-[11px] uppercase tracking-widest text-goldlt">
              {bi("Unlock $9 Starter Pack →", "立即解锁 $9 核心 5 件套 →", lang)}
            </div>
          </a>
          <a
            href="https://psyverse.fun/pay?src=miletus-engine&sku=sovereign-ai#arsenal"
            target="_blank"
            rel="noopener noreferrer"
            className="group panel rounded-md p-6 hover:panel-glow transition-shadow"
          >
            <div className="mono text-[10px] uppercase tracking-widest text-teal">
              {bi("FULL BUNDLE · $59 VS $2,214 (SAVE $2,155)", "全栈套件 · $59 对比 $2,214（立省 $2,155）", lang)}
            </div>
            <div className="mt-2 h-display text-2xl text-parch group-hover:text-teal transition-colors">
              {bi("Sovereign AI Hub (108 Tools · 106 Kits)", "Sovereign AI Hub（108 工具 · 106 源码包）", lang)}
            </div>
            <p className="mt-2 text-[13px] text-ink-dim font-serif leading-relaxed">
              {bi(
                "108 live Base USDC x402 APIs & MCP endpoints plus 106 self-hosted Node/CLI kits with 5-chain USDC/USDT verification.",
                "108 款在线 Base USDC x402 API 与 MCP 端点 + 106 套自托管 Node/CLI 源码包，支持 5 链 USDC/USDT 验签。",
              )}
            </p>
            <div className="mt-4 mono text-[11px] uppercase tracking-widest text-teal">
              {bi("Unlock All 106 Kits ($59) →", "解锁 All-106-Kit ($59) →", lang)}
            </div>
          </a>
        </div>
        <div className="mt-5 flex flex-wrap gap-6 mono text-[11px] uppercase tracking-widest text-ink-mute">
          <a href="https://psyverse.fun/pay?src=miletus-engine&sku=master" target="_blank" rel="noopener noreferrer" className="hover:text-goldlt transition-colors">
            {bi("Reality Sovereignty ($29/$49) ↗", "《现实主权》数字自贩机 (¥99/¥199) ↗", lang)}
          </a>
          <a href="https://ai-for-money.psyverse.fun/?src=miletus-engine" target="_blank" rel="noopener noreferrer" className="hover:text-teal transition-colors">
            {bi("AI for Money Playbooks ↗", "AI 搞钱实战配方库 ↗", lang)}
          </a>
          <a href="https://psyverse.fun/payment?src=miletus-engine" target="_blank" rel="noopener noreferrer" className="hover:text-teal transition-colors">
            {bi("WeChat · Alipay · Base USDC · PayPal ↗", "微信 · 支付宝 · Base USDC · PayPal ↗", lang)}
          </a>
        </div>
      </section>
    </div>
  );
}
