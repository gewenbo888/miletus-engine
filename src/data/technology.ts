export interface Tech {
  id: string;
  name_en: string; name_zh: string;
  glyph: string;          // single character / symbol for the node
  enabled_en: string; enabled_zh: string;   // what abstraction it enabled
  body_en: string; body_zh: string;
}

// Ordered roughly by the dependency chain practical → abstract.
export const TECHS: Tech[] = [
  { id: "fire", name_en: "Fire & Hearth", name_zh: "火与炉", glyph: "🜂",
    enabled_en: "energy control", enabled_zh: "能量控制",
    body_en: "The first managed energy gradient. Cooking externalises digestion, freeing metabolic budget for brains; the controlled flame is the prototype of every furnace, engine, and reactor since.",
    body_zh: "第一个被管理的能量梯度。烹饪把消化外置，为大脑腾出代谢预算；受控的火焰是此后一切炉、机、反应堆的原型。" },
  { id: "metallurgy", name_en: "Metallurgy", name_zh: "冶金", glyph: "⚒",
    enabled_en: "material transformation", enabled_zh: "物质变换",
    body_en: "Smelting proves that substances are not fixed: ore becomes metal, copper plus tin becomes bronze. The idea that matter has a hidden composition — recombinable by process — is a workshop rehearsal for the archē.",
    body_zh: "冶炼证明物质并非固定：矿石变金属，铜加锡成青铜。物质拥有可经由过程重组的隐藏成分——这一观念是『本原』在作坊里的预演。" },
  { id: "writing", name_en: "Writing", name_zh: "书写", glyph: "𒀀",
    enabled_en: "external memory", enabled_zh: "外部记忆",
    body_en: "Writing detaches knowledge from the living speaker. Records accumulate across generations; contradictions become visible and so arguable. Without the archive, no Babylonian eclipse table — and no Thales to reason from it.",
    body_zh: "书写把知识从活着的言说者身上剥离。记录跨代累积；矛盾变得可见，因而可争辩。没有档案，就没有巴比伦的日食表——也就没有泰勒斯据此推理。" },
  { id: "sailing", name_en: "Sailing & Navigation", name_zh: "航海与导航", glyph: "⛵",
    enabled_en: "spatial abstraction", enabled_zh: "空间抽象",
    body_en: "To cross open water out of sight of land, sailors abstract position from landmarks to stars and angles. Navigation forces a model of the sky and the Earth — geometry with your life at stake.",
    body_zh: "要在看不见陆地的开阔水面上航行，水手必须把位置从地标抽象到星辰与角度。导航逼出一个关于天与地的模型——一种以性命为赌注的几何。" },
  { id: "mathematics", name_en: "Mathematics", name_zh: "数学", glyph: "∑",
    enabled_en: "exact reasoning", enabled_zh: "精确推理",
    body_en: "Counting becomes calculation; calculation becomes proof. Number is the first thing humans manipulate that is purely abstract, perfectly repeatable, and indifferent to who you are. It is the native tongue of law-like nature.",
    body_zh: "计数成为计算；计算成为证明。数是人类操弄的第一种纯粹抽象、完全可重复、与你是谁无关之物。它是『律则化自然』的母语。" },
  { id: "astronomy", name_en: "Astronomy", name_zh: "天文学", glyph: "☉",
    enabled_en: "prediction", enabled_zh: "预测",
    body_en: "The sky is the one phenomenon both vast and perfectly regular. Tracking it rewards record-keeping with prediction — the first proof that the future can be computed. Prophecy gives way to forecast.",
    body_zh: "天空是唯一既浩瀚又完全规律的现象。追踪它，以预测回报记录——这是『未来可被计算』的第一个证明。预言让位于预报。" },
  { id: "geometry", name_en: "Geometry", name_zh: "几何", glyph: "△",
    enabled_en: "deductive structure", enabled_zh: "演绎结构",
    body_en: "Egyptian rope-stretchers re-survey flooded fields; the Greeks ask why the rules hold and demand proof from axioms. Geometry is where measurement becomes necessity — true not by trial but by reason.",
    body_zh: "埃及的拉绳者重新测量被淹的田地；希腊人追问规则为何成立，并要求从公理出发的证明。几何是测量成为必然之处——其真不靠试验，而靠理性。" },
  { id: "water", name_en: "Water Engineering", name_zh: "水利工程", glyph: "≈",
    enabled_en: "systems thinking", enabled_zh: "系统思维",
    body_en: "Aqueducts, qanats, the tunnel of Eupalinos on Samos dug from both ends to meet in the middle — water engineering demands planning a system you cannot see all at once. It trains the mind to hold an invisible whole.",
    body_zh: "渡槽、坎儿井、萨摩斯的欧帕里诺斯隧道（从两端开掘、于中间会合）——水利工程要求规划一个无法一次看全的系统。它训练心智去把握一个不可见的整体。" },
  { id: "mechanics", name_en: "Mechanics", name_zh: "机械", glyph: "⚙",
    enabled_en: "law from device", enabled_zh: "由器物得律",
    body_en: "Levers, pulleys, gears, and the screw reveal that force obeys ratios. The machine is a frozen theorem; later, Archimedes will read the law straight off the device. Practice hands theory its first equations.",
    body_zh: "杠杆、滑轮、齿轮与螺旋揭示力服从比例。机械是凝固的定理；后来，阿基米德将直接从器物上读出定律。实践把第一批方程交到理论手中。" },
];

// The meta-model equation terms
export const META_TERMS = [
  { en: "Trade Networks",        zh: "贸易网络" },
  { en: "Abstract Thought",      zh: "抽象思维" },
  { en: "Mathematics",           zh: "数学" },
  { en: "Navigation",            zh: "导航" },
  { en: "Writing",               zh: "书写" },
  { en: "Energy Control",        zh: "能量控制" },
  { en: "Systematic Observation",zh: "系统观察" },
  { en: "Rational Inquiry",      zh: "理性探究" },
];
