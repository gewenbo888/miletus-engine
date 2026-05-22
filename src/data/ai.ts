export interface AIQuestion {
  q_en: string; q_zh: string;
  cont_en: string; cont_zh: string;   // "continuation" reading
  rupture_en: string; rupture_zh: string; // "new kind" reading
}

export const AI_QUESTIONS: AIQuestion[] = [
  {
    q_en: "Is machine reasoning the heir of Milesian inquiry, or a break from it?",
    q_zh: "机器推理是米利都式探究的继承者，还是与之的断裂？",
    cont_en: "Continuation: a model that proposes hypotheses, derives consequences, and tests them against data is doing exactly what Thales began — seeking impersonal principles, only faster and at scale.",
    cont_zh: "延续：一个提出假说、推导后果、并对照数据检验的模型，正是泰勒斯所开创之事——寻求非人格的原理，只是更快、更大规模。",
    rupture_en: "Rupture: human inquiry sought understanding it could hold in a mind. A system that predicts without a representable 'why' may give us power without the comprehension the Milesians prized.",
    rupture_zh: "断裂：人类的探究寻求一种心智可以把握的理解。一个无需可表征的『为什么』就能预测的系统，或许给我们力量，却没有米利都人所珍视的领悟。",
  },
  {
    q_en: "Can discovery be automated without a human in the loop?",
    q_zh: "发现能否在无人介入的情况下被自动化？",
    cont_en: "Continuation: instruments have always extended cognition — the gnomon, the telescope, the computer. An autonomous discovery engine is the gnomon's distant grandchild.",
    cont_zh: "延续：仪器一直在延伸认知——日晷、望远镜、计算机。自主发现引擎是日晷遥远的孙辈。",
    rupture_en: "Rupture: every prior instrument reported to a human judge. If the loop closes — machine hypothesises, machine tests, machine accepts — knowledge may accrue that no person ever verifies.",
    rupture_zh: "断裂：此前每一件仪器都向人类裁判汇报。若回路闭合——机器提出假说、机器检验、机器接受——可能积累起无人验证过的知识。",
  },
  {
    q_en: "Does an intelligible nature require an intelligence that understands it?",
    q_zh: "可理解的自然，是否需要一个理解它的智能？",
    cont_en: "Continuation: 'intelligible' has always meant intelligible-to-someone. AI is just a new someone — a wider mind reading the same book of nature.",
    cont_zh: "延续：『可理解』一向意味着对某者可理解。AI 只是一个新的某者——一个更广阔的心智，在阅读同一本自然之书。",
    rupture_en: "Rupture: if models compress nature into weights no one can read, the world may become predictable yet not intelligible — a reversal of the Milesian bargain.",
    rupture_zh: "断裂：若模型把自然压缩进无人能读的权重，世界或许变得可预测却不可理解——这是对米利都契约的反转。",
  },
];

export interface Persona {
  id: string;
  role_en: string; role_zh: string;
  voice_en: string; voice_zh: string;
}

export const PERSONAS: Persona[] = [
  { id: "historian", role_en: "Historian of Science", role_zh: "科学史家",
    voice_en: "Resists the 'Greek miracle'. Insists the spark was lit by Babylonian data and Egyptian technique meeting Ionian argument — a network effect, not a lone genius.",
    voice_zh: "拒斥『希腊奇迹』。坚持火花的点燃，是巴比伦的数据、埃及的技术与爱奥尼亚的论证相遇——是网络效应，而非孤胆天才。" },
  { id: "philosopher", role_en: "Philosopher", role_zh: "哲学家",
    voice_en: "Watches the move from mythos to logos: not the discovery of new facts, but a new standard for what counts as an explanation at all.",
    voice_zh: "审视从神话到逻各斯的转变：这不是新事实的发现，而是对『何为解释』本身设立了新标准。" },
  { id: "mathematician", role_en: "Mathematician", role_zh: "数学家",
    voice_en: "Traces the line from rope-stretching to proof: the instant a measured rule becomes a necessary one, surveying becomes geometry.",
    voice_zh: "追溯从拉绳测量到证明的脉络：当一条测量出的规则变为必然的规则，测地术就成了几何学。" },
  { id: "cosmologist", role_en: "Cosmology Educator", role_zh: "宇宙学教育者",
    voice_en: "Shows how Anaximander's symmetry argument for an unsupported Earth is the same species of reasoning as a modern appeal to the isotropy of space.",
    voice_zh: "展示阿那克西曼德『大地无支撑』的对称性论证，与现代诉诸空间各向同性，属于同一类推理。" },
  { id: "technologist", role_en: "Technology Historian", role_zh: "技术史家",
    voice_en: "Reads furnaces, ships, and aqueducts as theory in disguise — practice that quietly rehearses the abstractions philosophy will later name.",
    voice_zh: "把炉、船、渡槽读作伪装的理论——实践悄然预演着哲学日后将命名的抽象。" },
  { id: "civilization", role_en: "Civilization Analyst", role_zh: "文明分析者",
    voice_en: "Models the whole arc as one recursive loop: trade funds inquiry, inquiry breeds technology, technology widens trade — across ancient, industrial, digital, and AI eras.",
    voice_zh: "把整段弧线建模为一个递归回路：贸易资助探究，探究孕育技术，技术拓宽贸易——贯穿古代、工业、数字与 AI 时代。" },
];
