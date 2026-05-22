export interface Doctrine {
  term_en: string; term_zh: string;
  body_en: string; body_zh: string;
}

export interface Philosopher {
  id: string;
  name_en: string; name_zh: string;
  greek: string;
  dates_en: string; dates_zh: string;
  epithet_en: string; epithet_zh: string;
  arche_en: string; arche_zh: string;
  lede_en: string; lede_zh: string;
  doctrines: Doctrine[];
  why_en: string; why_zh: string;
  legacy_en: string; legacy_zh: string;
}

export const PHILOSOPHERS: Philosopher[] = [
  {
    id: "thales",
    name_en: "Thales of Miletus", name_zh: "米利都的泰勒斯", greek: "Θαλῆς",
    dates_en: "c. 624 – c. 546 BCE", dates_zh: "约公元前 624 – 546",
    epithet_en: "The first to ask what everything is made of",
    epithet_zh: "第一个追问万物由何构成的人",
    arche_en: "Water (ὕδωρ)", arche_zh: "水（ὕδωρ）",
    lede_en: "Thales is the hinge on which Western thought turns from myth to inquiry. He proposed that beneath the apparent chaos of the world lies a single underlying substance — and that it could be named, argued for, and disputed. The content of his answer (water) matters far less than the form of his question: what is the arche, the originating principle of all things?",
    lede_zh: "泰勒斯是西方思想从神话转向探究的枢纽。他提出，在世界表面的混乱之下存在一种单一的根本物质——而它可以被命名、被论证、被质疑。他答案的内容（水）远不如他问题的形式重要：什么是本原（archē），万物的本源原理？",
    doctrines: [
      { term_en: "Water as archē", term_zh: "水作为本原",
        body_en: "All things arise from water and return to it. Earth floats on water; moisture is the seed of life and the medium of change. The claim is wrong — but it is the right kind of wrong: a single, natural, testable cause rather than a god's will.",
        body_zh: "万物源于水，又复归于水。大地浮于水上；湿润是生命的种子、变化的介质。这个论断是错的——但它是正确意义上的错：它给出的是单一、自然、可检验的原因，而非神的意志。" },
      { term_en: "Eclipse prediction", term_zh: "日食预测",
        body_en: "Tradition credits Thales with predicting the solar eclipse of 585 BCE, drawing on Babylonian records of lunar-solar cycles. Whether literal or legendary, it marks a new ambition: the heavens run on periods a human mind can compute.",
        body_zh: "传统将公元前 585 年日食的预测归于泰勒斯，依据是巴比伦关于日月周期的记录。无论是史实还是传说，它都标志着一种新的雄心：天象遵循人脑可以计算的周期。" },
      { term_en: "Geometry & measurement", term_zh: "几何与测量",
        body_en: "He is said to have measured the height of pyramids by their shadows and a ship's distance from shore by triangulation. The 'Theorem of Thales' (an angle inscribed in a semicircle is right) abstracts surveying into proof.",
        body_zh: "据说他用影子测量金字塔的高度，用三角测量法计算船与岸的距离。『泰勒斯定理』（半圆上的圆周角为直角）把测地术抽象为证明。" },
      { term_en: "Egyptian & Babylonian debt", term_zh: "对埃及与巴比伦的承继",
        body_en: "Thales did not invent from nothing. Egyptian land-survey and Babylonian astronomy supplied centuries of data and technique. His leap was to demand reasons, not just recipes — to turn know-how into know-why.",
        body_zh: "泰勒斯并非凭空创造。埃及的土地测量与巴比伦的天文学提供了数百年的数据与技术。他的飞跃在于要求理由而非配方——把『知其然』变为『知其所以然』。" },
    ],
    why_en: "Aristotle names Thales the first physiologos — the first to seek a natural account of nature. Not because his answer was correct, but because he replaced 'the gods did it' with 'there is a principle, and we can argue about it.' That move — substituting argument for authority — is the seed of science.",
    why_zh: "亚里士多德称泰勒斯为第一位 physiologos——第一个为自然寻求自然解释的人。不是因为他的答案正确，而是因为他用『存在一个原理，我们可以为之争辩』取代了『诸神所为』。这一举动——以论证取代权威——正是科学的种子。",
    legacy_en: "Every later 'theory of everything', from atoms to fields to strings, is a descendant of Thales' single question. The unity of nature became a research program.",
    legacy_zh: "此后每一个『万物理论』，从原子到场到弦，都是泰勒斯那个单一问题的后裔。自然的统一性成为一项研究纲领。",
  },
  {
    id: "anaximander",
    name_en: "Anaximander of Miletus", name_zh: "米利都的阿那克西曼德", greek: "Ἀναξίμανδρος",
    dates_en: "c. 610 – c. 546 BCE", dates_zh: "约公元前 610 – 546",
    epithet_en: "The first to draw the world and to think the boundless",
    epithet_zh: "第一个绘制世界、思考无限者的人",
    arche_en: "The apeiron (ἄπειρον) — the boundless", arche_zh: "阿派朗（ἄπειρον）· 无定者",
    lede_en: "Anaximander, pupil of Thales, made the decisive abstraction: the source of all things cannot itself be any one thing. If water were primary, it would overwhelm its opposite, fire. So the origin must be indeterminate — the apeiron, boundless and ageless, out of which opposites separate and into which they return, paying 'penalty to one another for their injustice according to the ordinance of time.'",
    lede_zh: "泰勒斯的学生阿那克西曼德做出了决定性的抽象：万物之源本身不可能是任何一种具体之物。若水为本原，它将压倒它的对立面——火。因此本源必须是无定的——阿派朗，无限而不老，对立之物从中分离、又复归于它，『依时间的法令，为彼此的不义而相互偿付』。",
    doctrines: [
      { term_en: "The apeiron", term_zh: "阿派朗（无定者）",
        body_en: "The first truly abstract concept in Western thought: a principle defined not by what it is but by what it lacks — limit, determination, decay. The arche is lifted out of the sensible world entirely.",
        body_zh: "西方思想中第一个真正抽象的概念：一个不由『它是什么』、而由『它缺乏什么』来定义的原理——无界限、无规定、无衰朽。本原被彻底提升出可感世界之外。" },
      { term_en: "Cosmology without supports", term_zh: "无支撑的宇宙论",
        body_en: "Anaximander suspended the Earth in the centre of the cosmos, held by nothing, equidistant from all things and so with no reason to move. It is arguably the first argument from symmetry — and it abolished the need for Atlas, turtles, or pillars.",
        body_zh: "阿那克西曼德把大地悬于宇宙中心，不受任何支撑，与万物等距，因而没有移动的理由。这可以说是史上第一个对称性论证——它废除了对阿特拉斯、巨龟或支柱的需要。" },
      { term_en: "Proto-evolution", term_zh: "原始演化思想",
        body_en: "He held that the first animals arose from moisture and that humans must have developed from creatures of another kind, since a human infant could not have survived unaided. A naturalistic origin of life, twenty-four centuries before Darwin.",
        body_zh: "他认为最初的动物源于湿气，而人类必定是从另一类生物发展而来，因为人类的婴儿无法独自存活。这是一种自然主义的生命起源观，比达尔文早了二十四个世纪。" },
      { term_en: "The first map & gnomon", term_zh: "第一幅地图与日晷",
        body_en: "Credited with the first map of the inhabited world and with introducing the gnomon (a vertical rod) to Greece to mark solstices and equinoxes. To map and to measure time is to claim the world is regular.",
        body_zh: "他被认为绘制了第一幅有人居世界的地图，并把日晷（一根竖杆）引入希腊以标记至点与分点。绘制地图、度量时间，即是宣称世界是有规律的。" },
    ],
    why_en: "Where Thales named a substance, Anaximander named a structure. He showed that explanation could climb above the senses into pure concept — and that the cosmos could be modelled, mapped, and reasoned about as a balanced system. This is theory in the modern sense.",
    why_zh: "泰勒斯命名了一种物质，阿那克西曼德则命名了一种结构。他证明解释可以攀升到感官之上、进入纯粹概念——宇宙可以作为一个平衡的系统被建模、被绘制、被推理。这是现代意义上的『理论』。",
    legacy_en: "The apeiron prefigures every modern appeal to an underlying field, vacuum, or symmetry from which determinate things emerge. Cosmology as a mathematical science starts here.",
    legacy_zh: "阿派朗预示了现代一切对底层场、真空或对称性的诉求——确定之物由此涌现。作为数学科学的宇宙学，始于此处。",
  },
  {
    id: "anaximenes",
    name_en: "Anaximenes of Miletus", name_zh: "米利都的阿那克西美尼", greek: "Ἀναξιμένης",
    dates_en: "c. 586 – c. 526 BCE", dates_zh: "约公元前 586 – 526",
    epithet_en: "The first to give change a mechanism",
    epithet_zh: "第一个为变化给出机制的人",
    arche_en: "Air (ἀήρ) — through condensation & rarefaction", arche_zh: "气（ἀήρ）· 凝聚与稀散",
    lede_en: "Anaximenes seems, at first, to retreat from Anaximander's bold abstraction back to a concrete element — air. But his real innovation is deeper: he supplies a mechanism. Air becomes fire when rarefied; wind, cloud, water, earth, and stone as it condenses. A single substance plus a single quantitative process generates all qualitative variety. This is the first reductive physics.",
    lede_zh: "乍看之下，阿那克西美尼似乎从阿那克西曼德大胆的抽象退回到一种具体元素——气。但他真正的创新更为深刻：他给出了一种机制。气稀散则成火；凝聚则依次成风、云、水、土、石。单一物质加上单一的量变过程，生成全部的质的多样性。这是第一种还原论物理学。",
    doctrines: [
      { term_en: "Air as archē", term_zh: "气作为本原",
        body_en: "Air is boundless enough to be universal yet familiar enough to observe. Breath (pneuma) is life; the cosmos itself breathes. Anaximenes binds the macrocosm and the living body in one principle.",
        body_zh: "气足够无限，可以是普遍的；又足够熟悉，可以被观察。呼吸（pneuma）即生命；宇宙本身在呼吸。阿那克西美尼以一个原理把宏观宇宙与活的身体联结起来。" },
      { term_en: "Condensation & rarefaction", term_zh: "凝聚与稀散",
        body_en: "The master idea: quality is reducible to quantity. Differences in heat, density, and kind are differences in how tightly air is packed. Two thousand years later, the kinetic theory of gases vindicates exactly this intuition.",
        body_zh: "核心思想：质可还原为量。冷热、疏密、种类的差异，归结于气被压缩的程度。两千年后，气体动理论恰恰印证了这一直觉。" },
      { term_en: "Empirical anchor", term_zh: "经验的锚点",
        body_en: "He pointed to a homely observation: breath blown with open lips is warm, blown through pursed lips is cold. Compression cools, expansion warms — an everyday experiment standing in for a cosmic law.",
        body_zh: "他诉诸一个朴素的观察：张口呵气是温的，撮唇吹气是凉的。压缩使之冷、膨胀使之暖——一个日常实验充当宇宙法则的代言。" },
      { term_en: "Quantitative turn", term_zh: "量化的转向",
        body_en: "By making the difference between things a matter of more-or-less rather than either-or, Anaximenes opens the door to measurement as the language of nature. Physics becomes, in principle, arithmetic.",
        body_zh: "通过把事物之间的差异变为『多与少』而非『是与否』，阿那克西美尼为『测量作为自然的语言』敞开了门。物理学在原则上成为算术。" },
    ],
    why_en: "Anaximenes completes the Milesian arc. Thales asks the question; Anaximander abstracts it; Anaximenes makes it mechanical and quantitative. Together they establish the three moves science never abandons: seek one cause, model it abstractly, and explain change by measurable process.",
    why_zh: "阿那克西美尼完成了米利都学派的弧线。泰勒斯提出问题；阿那克西曼德将其抽象；阿那克西美尼使之机械化、量化。三人共同确立了科学从未放弃的三步：寻求单一原因、抽象建模、以可测量的过程解释变化。",
    legacy_en: "The reduction of quality to quantity is the deep grammar of modern physics. From thermodynamics to statistical mechanics, Anaximenes' wager — that 'how much' explains 'what kind' — keeps paying out.",
    legacy_zh: "把质还原为量，是现代物理学的深层语法。从热力学到统计力学，阿那克西美尼的赌注——『多少』解释『何种』——一直在兑现。",
  },
];
