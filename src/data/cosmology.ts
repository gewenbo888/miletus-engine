export interface CosmoModel {
  id: string;
  name_en: string; name_zh: string;
  author_en: string; author_zh: string;
  kind: "myth" | "rational";
  body_en: string; body_zh: string;
}

export const MODELS: CosmoModel[] = [
  { id: "babylonian-myth", name_en: "The Cosmic Sea", name_zh: "宇宙之海",
    author_en: "Babylonian / Enūma Eliš", author_zh: "巴比伦 ·《埃努玛·埃利什》",
    kind: "myth",
    body_en: "The world is the body of a slain goddess; the sky is held back water, the Earth her corpse. Order is a victory of gods over chaos, renewed by ritual. The cosmos has a biography, not a mechanism.",
    body_zh: "世界是被杀女神的躯体；天是被挡住的水，地是她的尸身。秩序是诸神战胜混沌的胜利，借由仪式不断更新。宇宙拥有一部传记，而非一套机制。" },
  { id: "egyptian-myth", name_en: "Nut & Geb", name_zh: "努特与盖布",
    author_en: "Egyptian cosmogony", author_zh: "埃及创世论",
    kind: "myth",
    body_en: "The sky-goddess Nut arches over the earth-god Geb; the sun is sailed across her body each day in a boat. Regularity is divine routine — reliable because a god is faithful, not because a law is binding.",
    body_zh: "天空女神努特拱身覆于大地之神盖布之上；太阳每日乘舟驶过她的身体。规律是神的例行公事——之所以可靠，是因为神忠实，而非因为律则有约束力。" },
  { id: "thales-cosmos", name_en: "Earth on Water", name_zh: "大地浮于水",
    author_en: "Thales", author_zh: "泰勒斯",
    kind: "rational",
    body_en: "The Earth floats on water like a log; earthquakes are the sloshing of that sea, not a god's anger. The explanation is still wrong, but it is the first to be physical — a cause you could, in principle, check.",
    body_zh: "大地像木头一样浮在水上；地震是这片海的晃动，而非神的愤怒。解释依然是错的，但它是第一个物理性的——一个原则上可以检验的原因。" },
  { id: "anaximander-cosmos", name_en: "The Suspended Earth", name_zh: "悬浮的大地",
    author_en: "Anaximander", author_zh: "阿那克西曼德",
    kind: "rational",
    body_en: "A cylindrical Earth hangs unsupported at the centre, equidistant from everything and so with no reason to fall. The heavenly bodies are rings of fire seen through holes. The first cosmos governed by symmetry and proportion.",
    body_zh: "圆柱形的大地无所支撑地悬于中心，与万物等距，因而没有坠落的理由。天体是透过孔洞所见的火环。这是第一个由对称与比例所支配的宇宙。" },
  { id: "anaximenes-cosmos", name_en: "Cosmos of Compressed Air", name_zh: "压缩之气的宇宙",
    author_en: "Anaximenes", author_zh: "阿那克西美尼",
    kind: "rational",
    body_en: "Earth and the heavenly bodies ride on air; the stars are fixed like nails in a crystalline vault, condensed from the same air as everything else. One substance, one process, one cosmos — a unified physics of the sky.",
    body_zh: "大地与天体浮于气上；繁星如钉子般固定在水晶天穹上，与万物一样由气凝聚而成。一种物质、一个过程、一个宇宙——一种统一的天空物理学。" },
];

export interface ContrastRow {
  axis_en: string; axis_zh: string;
  myth_en: string; myth_zh: string;
  logos_en: string; logos_zh: string;
}

export const MYTHOS_LOGOS: ContrastRow[] = [
  { axis_en: "Source of order", axis_zh: "秩序的来源",
    myth_en: "The will of gods and ancestors", myth_zh: "诸神与祖先的意志",
    logos_en: "Impersonal, discoverable principles", logos_zh: "非人格的、可被发现的原理" },
  { axis_en: "Form of explanation", axis_zh: "解释的形式",
    myth_en: "Narrative — who did what to whom", myth_zh: "叙事——谁对谁做了什么",
    logos_en: "Causal model — what follows from what", logos_zh: "因果模型——由什么推出什么" },
  { axis_en: "Authority", axis_zh: "权威",
    myth_en: "Sacred tradition; revelation", myth_zh: "神圣传统；启示",
    logos_en: "Public argument open to challenge", logos_zh: "可被挑战的公开论证" },
  { axis_en: "Status of error", axis_zh: "错误的地位",
    myth_en: "Impiety or transgression", myth_zh: "不敬或僭越",
    logos_en: "A refuted hypothesis — progress", logos_zh: "被反驳的假说——即进步" },
  { axis_en: "Time", axis_zh: "时间",
    myth_en: "Cyclical, ritually renewed", myth_zh: "循环的，由仪式更新",
    logos_en: "Regular periods one can compute", logos_zh: "可被计算的规律周期" },
  { axis_en: "The future", axis_zh: "未来",
    myth_en: "Prophecy & omen", myth_zh: "预言与征兆",
    logos_en: "Prediction & forecast", logos_zh: "预测与预报" },
];
