export interface Era {
  id: string;
  span_en: string; span_zh: string;
  title_en: string; title_zh: string;
  body_en: string; body_zh: string;
  hue: string;
  events: { y_en: string; y_zh: string; t_en: string; t_zh: string }[];
}

export const ERAS: Era[] = [
  {
    id: "myth",
    span_en: "before c. 600 BCE", span_zh: "约公元前 600 年以前",
    title_en: "Mythic Cosmos", title_zh: "神话宇宙",
    body_en: "Reality is narrated, not modelled. Cause is will — of gods, ancestors, spirits. Knowledge is technique handed down: how to sow, smelt, sail, and survey, without asking why it works.",
    body_zh: "现实被叙述，而非被建模。原因即意志——诸神、祖先、神灵的意志。知识是代代相传的技艺：如何播种、冶炼、航行、测地，却不追问它为何有效。",
    hue: "#8a6a2f",
    events: [
      { y_en: "c. 3200 BCE", y_zh: "约前 3200", t_en: "Cuneiform & hieroglyphs — writing fixes memory", t_zh: "楔形文字与象形文字——书写固定了记忆" },
      { y_en: "c. 1800 BCE", y_zh: "约前 1800", t_en: "Babylonian astronomy tabulates the heavens", t_zh: "巴比伦天文学把天象列成表格" },
      { y_en: "c. 1500 BCE", y_zh: "约前 1500", t_en: "Egyptian land-survey & geometry of the Nile", t_zh: "埃及的土地测量与尼罗河几何学" },
    ],
  },
  {
    id: "miletus",
    span_en: "c. 600 – 400 BCE", span_zh: "约公元前 600 – 400",
    title_en: "The Milesian Spark", title_zh: "米利都之火",
    body_en: "On the Ionian coast, merchants meet the data of three civilizations and begin to ask for reasons. Thales, Anaximander, Anaximenes replace divine will with natural principle. Logos is born.",
    body_zh: "在爱奥尼亚海岸，商人们汇集了三大文明的数据，开始追问理由。泰勒斯、阿那克西曼德、阿那克西美尼以自然原理取代神意。逻各斯由此诞生。",
    hue: "#5fd4c4",
    events: [
      { y_en: "585 BCE", y_zh: "前 585", t_en: "Thales (reputedly) predicts a solar eclipse", t_zh: "泰勒斯（据传）预测一次日食" },
      { y_en: "c. 550 BCE", y_zh: "约前 550", t_en: "Anaximander's apeiron & first world map", t_zh: "阿那克西曼德的阿派朗与第一幅世界地图" },
      { y_en: "c. 530 BCE", y_zh: "约前 530", t_en: "Pythagoras: number as the structure of reality", t_zh: "毕达哥拉斯：数作为现实的结构" },
    ],
  },
  {
    id: "classical",
    span_en: "c. 400 BCE – 200 CE", span_zh: "约公元前 400 – 公元 200",
    title_en: "Greek Synthesis", title_zh: "希腊综合",
    body_en: "Inquiry becomes a system. Euclid axiomatises geometry; Aristotle classifies nature; Archimedes fuses mathematics with machines; Ptolemy and Eratosthenes measure the cosmos and the Earth.",
    body_zh: "探究成为体系。欧几里得把几何公理化；亚里士多德为自然分类；阿基米德把数学与机械熔为一体；托勒密与埃拉托色尼测量宇宙与大地。",
    hue: "#6fe3f0",
    events: [
      { y_en: "c. 300 BCE", y_zh: "约前 300", t_en: "Euclid's Elements — proof as architecture", t_zh: "欧几里得《几何原本》——证明作为建筑" },
      { y_en: "c. 240 BCE", y_zh: "约前 240", t_en: "Eratosthenes measures Earth's circumference", t_zh: "埃拉托色尼测得地球周长" },
      { y_en: "c. 250 BCE", y_zh: "约前 250", t_en: "Archimedes: levers, buoyancy, the infinite", t_zh: "阿基米德：杠杆、浮力、无穷" },
    ],
  },
  {
    id: "islamic",
    span_en: "c. 800 – 1300 CE", span_zh: "约公元 800 – 1300",
    title_en: "The House of Wisdom", title_zh: "智慧宫",
    body_en: "Greek inquiry is preserved, translated, and surpassed. Baghdad, Cairo, Córdoba: al-Khwārizmī founds algebra, Ibn al-Haytham makes optics experimental, astronomers refine the heavens. The torch passes east, then back.",
    body_zh: "希腊的探究被保存、翻译并被超越。巴格达、开罗、科尔多瓦：花拉子米创立代数，海什木使光学走向实验，天文学家精修天象。火炬东传，再西归。",
    hue: "#8a7bd8",
    events: [
      { y_en: "c. 820 CE", y_zh: "约 820", t_en: "al-Khwārizmī: algebra & the algorithm", t_zh: "花拉子米：代数与算法" },
      { y_en: "c. 1021 CE", y_zh: "约 1021", t_en: "Ibn al-Haytham's Book of Optics — the experiment", t_zh: "海什木《光学之书》——实验方法" },
      { y_en: "c. 1100 CE", y_zh: "约 1100", t_en: "Translations flow into Latin Europe", t_zh: "译著涌入拉丁欧洲" },
    ],
  },
  {
    id: "scientific",
    span_en: "c. 1500 – 1700 CE", span_zh: "约公元 1500 – 1700",
    title_en: "Scientific Revolution", title_zh: "科学革命",
    body_en: "The Milesian wager — that nature is intelligible — is cashed out in mathematics and the telescope. Copernicus moves the Earth; Galileo writes the book of nature in triangles; Newton unifies heaven and falling apple.",
    body_zh: "米利都的赌注——自然可被理解——在数学与望远镜中兑现。哥白尼移动了地球；伽利略以三角形书写自然之书；牛顿统一了天空与坠落的苹果。",
    hue: "#c9a24b",
    events: [
      { y_en: "1543", y_zh: "1543", t_en: "Copernicus: the Sun at the centre", t_zh: "哥白尼：太阳居中" },
      { y_en: "1610", y_zh: "1610", t_en: "Galileo's telescope; mathematised motion", t_zh: "伽利略的望远镜；运动的数学化" },
      { y_en: "1687", y_zh: "1687", t_en: "Newton's Principia — universal law", t_zh: "牛顿《原理》——普遍定律" },
    ],
  },
  {
    id: "industrial",
    span_en: "c. 1700 – 1950 CE", span_zh: "约公元 1700 – 1950",
    title_en: "Industrial & Energy Civilization", title_zh: "工业与能源文明",
    body_en: "Knowledge becomes power — literally. Thermodynamics turns heat into work; electromagnetism into light and signal; chemistry into materials. The lab and the factory fuse; rational inquiry becomes an engine of the economy.",
    body_zh: "知识化为力量——字面意义上的。热力学把热变为功；电磁学化为光与信号；化学化为材料。实验室与工厂融合；理性探究成为经济的引擎。",
    hue: "#c2553f",
    events: [
      { y_en: "1824", y_zh: "1824", t_en: "Carnot: the limits of the heat engine", t_zh: "卡诺：热机的极限" },
      { y_en: "1865", y_zh: "1865", t_en: "Maxwell's equations unify light & electricity", t_zh: "麦克斯韦方程统一光与电" },
      { y_en: "1905", y_zh: "1905", t_en: "Relativity & the quantum overturn intuition", t_zh: "相对论与量子颠覆直觉" },
    ],
  },
  {
    id: "semiconductor",
    span_en: "c. 1950 – 2010 CE", span_zh: "约公元 1950 – 2010",
    title_en: "Semiconductor Civilization", title_zh: "半导体文明",
    body_en: "Logic itself is etched into silicon. The transistor makes reasoning a manufactured commodity; information theory gives knowledge a unit. The Milesian dream of computing the cosmos becomes a global infrastructure.",
    body_zh: "逻辑本身被刻入硅。晶体管使推理成为可制造的商品；信息论给知识一个单位。米利都『计算宇宙』的梦想，成为全球性的基础设施。",
    hue: "#5fd4c4",
    events: [
      { y_en: "1948", y_zh: "1948", t_en: "Shannon: information has a measure (the bit)", t_zh: "香农：信息有了度量（比特）" },
      { y_en: "1958", y_zh: "1958", t_en: "The integrated circuit — logic etched in silicon", t_zh: "集成电路——逻辑刻入硅片" },
      { y_en: "1969", y_zh: "1969", t_en: "ARPANET — a network of knowledge", t_zh: "ARPANET——知识的网络" },
    ],
  },
  {
    id: "ai",
    span_en: "c. 2010 – now", span_zh: "约公元 2010 – 至今",
    title_en: "The Age of Machine Reasoning", title_zh: "机器推理时代",
    body_en: "For the first time, inquiry is no longer exclusively human. Models trained on the whole written record propose hypotheses, prove theorems, design molecules. The question Thales opened — can nature be reasoned about? — turns back on the reasoner.",
    body_zh: "探究第一次不再是人类独有的。在全部书面记录上训练的模型提出假说、证明定理、设计分子。泰勒斯开启的问题——自然可被推理吗？——如今回转向推理者本身。",
    hue: "#6fe3f0",
    events: [
      { y_en: "2012", y_zh: "2012", t_en: "Deep learning crosses the perception threshold", t_zh: "深度学习跨越感知阈值" },
      { y_en: "2020s", y_zh: "2020 年代", t_en: "Models fold proteins, prove theorems, write code", t_zh: "模型折叠蛋白、证明定理、编写代码" },
      { y_en: "now", y_zh: "当下", t_en: "Automated discovery — inquiry without a human in the loop?", t_zh: "自动化发现——无需人类介入的探究？" },
    ],
  },
];
