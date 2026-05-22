// Stylized map coordinates in a 1000×520 viewBox of the eastern Mediterranean / Near East.
export interface TradeNode {
  id: string;
  name_en: string; name_zh: string;
  x: number; y: number;
  kind: "miletus" | "greek" | "phoenician" | "egyptian" | "babylonian" | "persian";
  gift_en: string; gift_zh: string;   // what knowledge it contributed
}

export const NODES: TradeNode[] = [
  { id: "miletus",   name_en: "Miletus",   name_zh: "米利都",   x: 590, y: 196, kind: "miletus",
    gift_en: "Synthesis: turns inherited technique into argued theory.", gift_zh: "综合：把承继的技术变为论证的理论。" },
  { id: "athens",    name_en: "Athens",    name_zh: "雅典",     x: 520, y: 196, kind: "greek",
    gift_en: "Later home of the philosophical academy.", gift_zh: "后来成为哲学学园之所在。" },
  { id: "samos",     name_en: "Samos",     name_zh: "萨摩斯",   x: 566, y: 210, kind: "greek",
    gift_en: "Pythagoras' island — number-mysticism meets proof.", gift_zh: "毕达哥拉斯之岛——数的神秘主义与证明相遇。" },
  { id: "sardis",    name_en: "Sardis",    name_zh: "萨第斯",   x: 632, y: 176, kind: "persian",
    gift_en: "Lydian capital — coinage, the abstraction of value.", gift_zh: "吕底亚都城——铸币，价值的抽象。" },
  { id: "tyre",      name_en: "Tyre",      name_zh: "提尔",     x: 760, y: 286, kind: "phoenician",
    gift_en: "The alphabet — sound made into 22 abstract signs.", gift_zh: "字母表——把声音化为 22 个抽象符号。" },
  { id: "byblos",    name_en: "Byblos",    name_zh: "比布鲁斯", x: 758, y: 268, kind: "phoenician",
    gift_en: "Papyrus trade — the medium of portable knowledge.", gift_zh: "纸草贸易——可携带知识的介质。" },
  { id: "memphis",   name_en: "Memphis",   name_zh: "孟菲斯",   x: 720, y: 386, kind: "egyptian",
    gift_en: "Land geometry, monumental engineering, the calendar.", gift_zh: "土地几何、纪念性工程、历法。" },
  { id: "thebes",    name_en: "Thebes (Egypt)", name_zh: "底比斯（埃及）", x: 762, y: 446, kind: "egyptian",
    gift_en: "Stellar observation tied to the Nile flood.", gift_zh: "与尼罗河泛滥相系的恒星观测。" },
  { id: "babylon",   name_en: "Babylon",   name_zh: "巴比伦",   x: 884, y: 300, kind: "babylonian",
    gift_en: "Centuries of dated eclipse & planetary records; base-60.", gift_zh: "数百年带日期的日食与行星记录；六十进制。" },
  { id: "nineveh",   name_en: "Nineveh",   name_zh: "尼尼微",   x: 880, y: 246, kind: "babylonian",
    gift_en: "The great tablet libraries — archived sky-data.", gift_zh: "巨大的泥板图书馆——归档的天文数据。" },
  { id: "susa",      name_en: "Susa",      name_zh: "苏萨",     x: 940, y: 318, kind: "persian",
    gift_en: "Persian roads — empire as an information network.", gift_zh: "波斯御道——把帝国变为信息网络。" },
];

export interface TradeRoute { from: string; to: string; }
export const ROUTES: TradeRoute[] = [
  { from: "miletus", to: "tyre" },
  { from: "miletus", to: "babylon" },
  { from: "miletus", to: "memphis" },
  { from: "miletus", to: "sardis" },
  { from: "miletus", to: "samos" },
  { from: "miletus", to: "athens" },
  { from: "tyre", to: "byblos" },
  { from: "tyre", to: "memphis" },
  { from: "babylon", to: "nineveh" },
  { from: "babylon", to: "susa" },
  { from: "sardis", to: "susa" },
  { from: "memphis", to: "thebes" },
  { from: "sardis", to: "babylon" },
];

export interface Contributor {
  id: string;
  name_en: string; name_zh: string;
  hue: string;
  gave_en: string[]; gave_zh: string[];
}

export const CONTRIBUTORS: Contributor[] = [
  { id: "phoenician", name_en: "Phoenicians", name_zh: "腓尼基人", hue: "#c2553f",
    gave_en: ["The alphabet — phonetic abstraction", "Long-range maritime trade", "Purple dye & the economics of luxury", "Colonisation across the Mediterranean"],
    gave_zh: ["字母表——语音的抽象", "远程海上贸易", "紫染料与奢侈品经济", "遍布地中海的殖民" ] },
  { id: "egyptian", name_en: "Egyptians", name_zh: "埃及人", hue: "#c9a24b",
    gave_en: ["Practical geometry of land-survey", "Monumental engineering & quarrying", "The 365-day solar calendar", "Medicine & systematic record-keeping"],
    gave_zh: ["土地测量的实用几何", "纪念性工程与采石", "365 天太阳历", "医学与系统性记录"] },
  { id: "babylonian", name_en: "Babylonians", name_zh: "巴比伦人", hue: "#8a7bd8",
    gave_en: ["Centuries of dated astronomical tables", "Base-60 arithmetic (still in our clocks)", "Algebraic procedures & positional notation", "Eclipse & planetary period cycles"],
    gave_zh: ["数百年带日期的天文表", "六十进制（至今在我们的钟表里）", "代数程序与位值记数法", "日食与行星周期"] },
  { id: "greek", name_en: "Ionian Greeks", name_zh: "爱奥尼亚希腊人", hue: "#5fd4c4",
    gave_en: ["The demand for reasons, not recipes", "Geometry as deductive proof", "Public, contestable argument", "The concept of a natural law"],
    gave_zh: ["要求理由，而非配方", "几何作为演绎证明", "公开、可争辩的论证", "自然法则的概念"] },
  { id: "persian", name_en: "Lydians & Persians", name_zh: "吕底亚与波斯人", hue: "#6fe3f0",
    gave_en: ["Coined money — value abstracted", "Imperial road & postal networks", "Standardised weights & measures", "Cross-continental administration"],
    gave_zh: ["铸币——价值被抽象", "帝国道路与驿传网络", "标准化的度量衡", "跨大陆的行政管理"] },
];
