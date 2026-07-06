// Static study content (questions, focus areas, schedule generator).
// User data (ranking, points, friends) lives in the database — see src/lib/study-api.ts.

export type FocusId = "enem" | "policia" | "marinha" | "vestibular";

export type Focus = {
  id: FocusId;
  label: string;
  short: string;
  emoji: string;
  description: string;
};

export const FOCUSES: Focus[] = [
  { id: "enem", label: "ENEM", short: "ENEM", emoji: "🎓", description: "Vestibular nacional, redação e múltipla escolha" },
  { id: "policia", label: "Concursos Policiais", short: "Polícia", emoji: "🚓", description: "PF, PRF, PM, PC e Polícia Civil" },
  { id: "marinha", label: "Marinha / Forças Armadas", short: "Marinha", emoji: "⚓", description: "EAM, EN, EsSA, EEAR" },
  { id: "vestibular", label: "Vestibulares Específicos", short: "Vestibular", emoji: "📚", description: "FUVEST, UNICAMP, UFRJ e outros" },
];

export type Scope = "local" | "regional" | "nacional" | "mundial" | "amigos";

export const SCOPES: { id: Scope; label: string }[] = [
  { id: "local", label: "Local" },
  { id: "regional", label: "Regional" },
  { id: "nacional", label: "Nacional" },
  { id: "mundial", label: "Mundial" },
  { id: "amigos", label: "Amigos" },
];

export type Question = {
  id: string;
  focus: FocusId;
  subject: string;
  difficulty: "Fácil" | "Médio" | "Difícil";
  points: number;
  context?: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export const QUESTIONS: Question[] = [
  // ================= ENEM =================
  { id: "enem-mat-01", focus: "enem", subject: "Matemática", difficulty: "Médio", points: 20,
    prompt: "Em uma progressão aritmética, o primeiro termo é 3 e a razão é 4. Qual é o décimo termo?",
    options: ["35", "39", "40", "43"], correctIndex: 1,
    explanation: "a₁₀ = a₁ + 9·r = 3 + 9·4 = 39." },
  { id: "enem-mat-02", focus: "enem", subject: "Matemática", difficulty: "Fácil", points: 15,
    prompt: "Uma calça custa R$ 180,00 e está com 25% de desconto. Qual o valor final?",
    options: ["R$ 125,00", "R$ 135,00", "R$ 145,00", "R$ 155,00"], correctIndex: 1,
    explanation: "180 × (1 − 0,25) = 180 × 0,75 = 135." },
  { id: "enem-mat-03", focus: "enem", subject: "Matemática", difficulty: "Difícil", points: 35,
    prompt: "Qual a probabilidade de, ao lançar dois dados comuns, a soma ser 7?",
    options: ["1/12", "1/9", "1/6", "1/4"], correctIndex: 2,
    explanation: "São 6 combinações favoráveis em 36 possíveis: 6/36 = 1/6." },
  { id: "enem-mat-04", focus: "enem", subject: "Matemática", difficulty: "Médio", points: 25,
    prompt: "A função f(x) = 2x² − 8 tem raízes em:",
    options: ["x = ±2", "x = ±4", "x = ±√2", "x = 0 e x = 4"], correctIndex: 0,
    explanation: "2x² = 8 → x² = 4 → x = ±2." },
  { id: "enem-por-01", focus: "enem", subject: "Português", difficulty: "Fácil", points: 10,
    prompt: "Qual figura de linguagem aparece em 'O vento sussurrava na noite'?",
    options: ["Metáfora", "Personificação", "Hipérbole", "Ironia"], correctIndex: 1,
    explanation: "Atribuir ação humana (sussurrar) a algo inanimado é personificação." },
  { id: "enem-por-02", focus: "enem", subject: "Português", difficulty: "Médio", points: 20,
    context: "\"Eu não tinha este rosto de hoje, / assim calmo, assim triste, assim magro, / nem estes olhos tão vazios, / nem o lábio amargo.\" (Cecília Meireles, Retrato)",
    prompt: "O eu-lírico do poema estabelece principalmente uma relação de:",
    options: ["Alegria com o presente", "Comparação entre passado e presente", "Crítica social explícita", "Descrição de outra pessoa"], correctIndex: 1,
    explanation: "O 'não tinha este rosto de hoje' contrapõe o que era antes ao que é agora." },
  { id: "enem-red-01", focus: "enem", subject: "Redação", difficulty: "Médio", points: 20,
    prompt: "Na estrutura dissertativo-argumentativa do ENEM, a introdução deve conter:",
    options: ["Apenas a tese", "Contextualização e tese", "Somente dados estatísticos", "A proposta de intervenção"], correctIndex: 1,
    explanation: "A introdução apresenta o tema (contextualização) e antecipa o posicionamento (tese)." },
  { id: "enem-bio-01", focus: "enem", subject: "Biologia", difficulty: "Médio", points: 20,
    prompt: "A fotossíntese ocorre principalmente em qual organela?",
    options: ["Mitocôndria", "Cloroplasto", "Ribossomo", "Complexo de Golgi"], correctIndex: 1,
    explanation: "Os cloroplastos contêm clorofila e realizam a fotossíntese." },
  { id: "enem-bio-02", focus: "enem", subject: "Biologia", difficulty: "Difícil", points: 30,
    context: "Um casal, ambos heterozigotos para uma característica autossômica recessiva (Aa × Aa), teve quatro filhos.",
    prompt: "Qual a probabilidade de, em uma nova gestação, nascer uma criança homozigota recessiva (aa)?",
    options: ["1/8", "1/4", "1/2", "3/4"], correctIndex: 1,
    explanation: "Cruzamento Aa × Aa produz 1 AA : 2 Aa : 1 aa → 1/4 de aa." },
  { id: "enem-his-01", focus: "enem", subject: "História", difficulty: "Médio", points: 20,
    prompt: "A Lei Áurea, que aboliu a escravidão no Brasil, foi assinada em:",
    options: ["1808", "1850", "1888", "1889"], correctIndex: 2,
    explanation: "Assinada pela Princesa Isabel em 13 de maio de 1888." },
  { id: "enem-geo-01", focus: "enem", subject: "Geografia", difficulty: "Médio", points: 20,
    prompt: "O bioma que ocupa a maior parte do território brasileiro é:",
    options: ["Cerrado", "Mata Atlântica", "Amazônia", "Caatinga"], correctIndex: 2,
    explanation: "A Amazônia cobre cerca de 49% do território nacional." },
  { id: "enem-fis-01", focus: "enem", subject: "Física", difficulty: "Médio", points: 25,
    prompt: "Uma força de 20 N atua sobre um corpo de 5 kg. Qual a aceleração produzida?",
    options: ["2 m/s²", "4 m/s²", "5 m/s²", "25 m/s²"], correctIndex: 1,
    explanation: "F = m·a → a = F/m = 20/5 = 4 m/s² (2ª lei de Newton)." },
  { id: "enem-qui-01", focus: "enem", subject: "Química", difficulty: "Médio", points: 20,
    prompt: "Qual o número de prótons do átomo de sódio (Na, Z = 11)?",
    options: ["11", "12", "22", "23"], correctIndex: 0,
    explanation: "O número atômico (Z) é o número de prótons: Z = 11." },

  // ================= POLÍCIA =================
  { id: "pol-const-01", focus: "policia", subject: "Direito Constitucional", difficulty: "Médio", points: 25,
    context: "Art. 6º CF/88: São direitos sociais a educação, a saúde, a alimentação, o trabalho, a moradia, o transporte, o lazer, a segurança, a previdência social, a proteção à maternidade e à infância, a assistência aos desamparados.",
    prompt: "Os direitos sociais previstos no art. 6º da CF/88 incluem, EXCETO:",
    options: ["Educação", "Saúde", "Propriedade privada", "Moradia"], correctIndex: 2,
    explanation: "Propriedade privada é direito individual (art. 5º), não social." },
  { id: "pol-const-02", focus: "policia", subject: "Direito Constitucional", difficulty: "Fácil", points: 15,
    prompt: "São Poderes da União, independentes e harmônicos entre si:",
    options: ["Executivo, Legislativo e Moderador", "Executivo, Legislativo e Judiciário", "Federal, Estadual e Municipal", "Presidencial, Ministerial e Congressual"], correctIndex: 1,
    explanation: "Art. 2º da CF/88: Executivo, Legislativo e Judiciário." },
  { id: "pol-const-03", focus: "policia", subject: "Direito Constitucional", difficulty: "Difícil", points: 35,
    prompt: "O habeas corpus é cabível quando:",
    options: ["Houver ameaça a direito líquido e certo", "Houver violação ou ameaça à liberdade de locomoção", "Se pretende obter certidão", "Se pretende proteger dado pessoal"], correctIndex: 1,
    explanation: "Art. 5º LXVIII: HC protege a liberdade de locomoção (ir, vir e permanecer)." },
  { id: "pol-penal-01", focus: "policia", subject: "Direito Penal", difficulty: "Médio", points: 25,
    prompt: "O crime consumado é aquele em que:",
    options: ["O agente desiste voluntariamente", "Reúnem-se todos os elementos da definição legal", "Não há resultado", "É praticado por dois ou mais agentes"], correctIndex: 1,
    explanation: "Art. 14, I, CP: consuma-se quando presentes todos os elementos do tipo penal." },
  { id: "pol-penal-02", focus: "policia", subject: "Direito Penal", difficulty: "Difícil", points: 35,
    prompt: "A legítima defesa exige, entre outros requisitos:",
    options: ["Agressão futura e incerta", "Uso imoderado dos meios", "Agressão atual ou iminente e injusta", "Provocação do agente"], correctIndex: 2,
    explanation: "Art. 25 CP: agressão injusta, atual ou iminente, com uso moderado dos meios necessários." },
  { id: "pol-log-01", focus: "policia", subject: "Raciocínio Lógico", difficulty: "Difícil", points: 35,
    prompt: "Se todo A é B, e algum B é C, então:",
    options: ["Todo A é C", "Algum A é C", "Nenhum A é C", "Não se pode concluir"], correctIndex: 3,
    explanation: "A relação entre A e C não pode ser determinada apenas com essas premissas." },
  { id: "pol-log-02", focus: "policia", subject: "Raciocínio Lógico", difficulty: "Médio", points: 20,
    prompt: "A negação de 'Todo policial é corajoso' é:",
    options: ["Nenhum policial é corajoso", "Algum policial não é corajoso", "Todo policial não é corajoso", "Algum policial é corajoso"], correctIndex: 1,
    explanation: "A negação de 'todo A é B' é 'existe pelo menos um A que não é B'." },
  { id: "pol-por-01", focus: "policia", subject: "Português", difficulty: "Médio", points: 20,
    prompt: "Assinale a alternativa em que a crase está corretamente empregada:",
    options: ["Vou à Brasília histórica", "Refiro-me à ela", "Cheguei à casa cedo", "Vou à pé até lá"], correctIndex: 0,
    explanation: "Diante de nome de lugar especificado, usa-se crase: 'Vou à Brasília histórica'." },
  { id: "pol-inf-01", focus: "policia", subject: "Informática", difficulty: "Fácil", points: 15,
    prompt: "No Windows, o atalho para copiar um item selecionado é:",
    options: ["Ctrl + X", "Ctrl + C", "Ctrl + V", "Ctrl + Z"], correctIndex: 1,
    explanation: "Ctrl+C copia; Ctrl+X recorta; Ctrl+V cola; Ctrl+Z desfaz." },
  { id: "pol-inf-02", focus: "policia", subject: "Informática", difficulty: "Médio", points: 20,
    prompt: "Um firewall tem como principal função:",
    options: ["Editar documentos", "Filtrar tráfego de rede conforme regras", "Compactar arquivos", "Gerenciar impressoras"], correctIndex: 1,
    explanation: "O firewall controla tráfego de entrada/saída conforme políticas de segurança." },
  { id: "pol-adm-01", focus: "policia", subject: "Direito Administrativo", difficulty: "Médio", points: 25,
    prompt: "Os princípios expressos da Administração Pública no art. 37 da CF/88 são:",
    options: ["Legalidade, moralidade, eficiência, publicidade e impessoalidade", "Legalidade, eficácia, transparência", "Hierarquia, disciplina, moralidade", "Legalidade, celeridade, oralidade"], correctIndex: 0,
    explanation: "LIMPE: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência." },

  // ================= MARINHA / FORÇAS ARMADAS =================
  { id: "mar-fis-01", focus: "marinha", subject: "Física", difficulty: "Médio", points: 25,
    prompt: "Um corpo em MRU percorre 120 m em 8 s. Qual sua velocidade?",
    options: ["10 m/s", "12 m/s", "15 m/s", "18 m/s"], correctIndex: 2,
    explanation: "v = d/t = 120/8 = 15 m/s." },
  { id: "mar-fis-02", focus: "marinha", subject: "Física", difficulty: "Difícil", points: 35,
    context: "Um objeto é lançado verticalmente para cima com velocidade inicial de 20 m/s. Considere g = 10 m/s².",
    prompt: "Qual a altura máxima atingida pelo objeto?",
    options: ["10 m", "20 m", "30 m", "40 m"], correctIndex: 1,
    explanation: "h = v₀²/(2g) = 400/20 = 20 m." },
  { id: "mar-fis-03", focus: "marinha", subject: "Física", difficulty: "Médio", points: 25,
    prompt: "A unidade de potência no SI é:",
    options: ["Joule", "Newton", "Watt", "Pascal"], correctIndex: 2,
    explanation: "1 W = 1 J/s no Sistema Internacional." },
  { id: "mar-mat-01", focus: "marinha", subject: "Matemática", difficulty: "Médio", points: 20,
    prompt: "Qual o valor de log₂ 32?",
    options: ["4", "5", "6", "8"], correctIndex: 1,
    explanation: "2⁵ = 32, logo log₂ 32 = 5." },
  { id: "mar-mat-02", focus: "marinha", subject: "Matemática", difficulty: "Difícil", points: 35,
    prompt: "Uma matriz A é 2×3 e B é 3×4. A matriz A·B terá dimensão:",
    options: ["2×4", "3×3", "2×3", "Não é possível multiplicar"], correctIndex: 0,
    explanation: "Produto de m×n por n×p resulta em m×p → 2×4." },
  { id: "mar-ing-01", focus: "marinha", subject: "Inglês", difficulty: "Fácil", points: 10,
    prompt: "Choose the correct form: 'She ___ to the academy every day.'",
    options: ["go", "goes", "going", "gone"], correctIndex: 1,
    explanation: "Terceira pessoa do singular no presente leva 's': goes." },
  { id: "mar-ing-02", focus: "marinha", subject: "Inglês", difficulty: "Médio", points: 20,
    context: "\"The Navy ship departed at dawn, carrying supplies to the coastal base. The crew had been preparing for the mission for weeks.\"",
    prompt: "According to the text, the crew:",
    options: ["Left without preparation", "Prepared for the mission for a long time", "Refused the mission", "Departed at noon"], correctIndex: 1,
    explanation: "'Had been preparing for weeks' indica preparação prolongada antes da partida." },
  { id: "mar-ing-03", focus: "marinha", subject: "Inglês", difficulty: "Médio", points: 20,
    prompt: "The past tense of 'to bring' is:",
    options: ["Bringed", "Brang", "Brought", "Brung"], correctIndex: 2,
    explanation: "Bring é verbo irregular: bring / brought / brought." },
  { id: "mar-por-01", focus: "marinha", subject: "Português", difficulty: "Médio", points: 20,
    prompt: "Em 'Espero que você venha logo', o verbo 'venha' está no:",
    options: ["Indicativo presente", "Subjuntivo presente", "Imperativo afirmativo", "Infinitivo"], correctIndex: 1,
    explanation: "Após 'espero que', usa-se o presente do subjuntivo: venha." },
  { id: "mar-geo-01", focus: "marinha", subject: "Geografia", difficulty: "Médio", points: 20,
    prompt: "A Amazônia Azul refere-se a:",
    options: ["Ao rio Amazonas", "À área marítima sob jurisdição do Brasil", "A um projeto de reflorestamento", "Ao aquífero Guarani"], correctIndex: 1,
    explanation: "É o conjunto de águas jurisdicionais brasileiras (~5,7 milhões de km²), zona de atuação da Marinha." },
  { id: "mar-his-01", focus: "marinha", subject: "História", difficulty: "Médio", points: 20,
    prompt: "A Batalha Naval do Riachuelo, comemorada como Dia do Marinheiro, ocorreu durante:",
    options: ["Guerra do Paraguai", "Segunda Guerra Mundial", "Revolta da Armada", "Guerra dos Farrapos"], correctIndex: 0,
    explanation: "11 de junho de 1865, durante a Guerra do Paraguai." },

  // ================= VESTIBULAR =================
  { id: "vest-qui-01", focus: "vestibular", subject: "Química", difficulty: "Difícil", points: 35,
    prompt: "Qual o pH de uma solução com [H⁺] = 1×10⁻⁴ mol/L?",
    options: ["2", "3", "4", "10"], correctIndex: 2,
    explanation: "pH = -log[H⁺] = -log(10⁻⁴) = 4." },
  { id: "vest-qui-02", focus: "vestibular", subject: "Química", difficulty: "Médio", points: 25,
    prompt: "A ligação química entre Na e Cl no NaCl é classificada como:",
    options: ["Covalente apolar", "Covalente polar", "Iônica", "Metálica"], correctIndex: 2,
    explanation: "Metal (Na) + ametal (Cl) com grande diferença de eletronegatividade → ligação iônica." },
  { id: "vest-his-01", focus: "vestibular", subject: "História", difficulty: "Médio", points: 20,
    prompt: "A Revolução Francesa teve início em:",
    options: ["1776", "1789", "1799", "1815"], correctIndex: 1,
    explanation: "A Queda da Bastilha em 14 de julho de 1789 marcou o início." },
  { id: "vest-his-02", focus: "vestibular", subject: "História", difficulty: "Difícil", points: 30,
    context: "Entre 1964 e 1985, o Brasil viveu um regime político marcado por Atos Institucionais, censura à imprensa e restrição de direitos civis.",
    prompt: "O período descrito refere-se:",
    options: ["Ao Estado Novo", "À Ditadura Militar", "À República Velha", "Ao governo JK"], correctIndex: 1,
    explanation: "AI-5, censura e restrição a direitos caracterizam a Ditadura Militar brasileira (1964–1985)." },
  { id: "vest-fis-01", focus: "vestibular", subject: "Física", difficulty: "Difícil", points: 35,
    prompt: "Uma onda tem frequência de 500 Hz e velocidade de 340 m/s. Qual seu comprimento de onda?",
    options: ["0,68 m", "0,85 m", "1,47 m", "2,00 m"], correctIndex: 0,
    explanation: "λ = v/f = 340/500 = 0,68 m." },
  { id: "vest-mat-01", focus: "vestibular", subject: "Matemática", difficulty: "Médio", points: 25,
    prompt: "Qual o valor de sen(30°) + cos(60°)?",
    options: ["0", "1/2", "1", "√3/2"], correctIndex: 2,
    explanation: "sen 30° = 1/2 e cos 60° = 1/2; soma = 1." },
  { id: "vest-mat-02", focus: "vestibular", subject: "Matemática", difficulty: "Difícil", points: 35,
    prompt: "A soma dos ângulos internos de um polígono convexo de 8 lados é:",
    options: ["720°", "900°", "1080°", "1260°"], correctIndex: 2,
    explanation: "S = (n − 2)·180° = 6·180° = 1080°." },
  { id: "vest-lit-01", focus: "vestibular", subject: "Literatura", difficulty: "Médio", points: 20,
    prompt: "'Dom Casmurro', de Machado de Assis, pertence à escola:",
    options: ["Romantismo", "Realismo", "Naturalismo", "Modernismo"], correctIndex: 1,
    explanation: "Machado é o principal nome do Realismo brasileiro." },
  { id: "vest-lit-02", focus: "vestibular", subject: "Literatura", difficulty: "Difícil", points: 30,
    context: "\"E agora, José? / A festa acabou, / a luz apagou, / o povo sumiu, / a noite esfriou, / e agora, José?\" (Carlos Drummond de Andrade)",
    prompt: "O poema expressa, sobretudo:",
    options: ["Euforia diante do futuro", "Sentimento de vazio e desamparo existencial", "Crítica ao regime monárquico", "Descrição da natureza"], correctIndex: 1,
    explanation: "A repetição de 'e agora' e as imagens de fim traduzem angústia existencial modernista." },
  { id: "vest-bio-01", focus: "vestibular", subject: "Biologia", difficulty: "Médio", points: 25,
    prompt: "A molécula responsável por transportar informação genética do núcleo aos ribossomos é o:",
    options: ["DNA", "RNAt", "RNAm", "RNAr"], correctIndex: 2,
    explanation: "O RNA mensageiro leva o código do DNA até o ribossomo para a tradução." },
  { id: "vest-geo-01", focus: "vestibular", subject: "Geografia", difficulty: "Médio", points: 20,
    prompt: "O fenômeno El Niño está associado ao aquecimento anômalo das águas do:",
    options: ["Oceano Atlântico Sul", "Oceano Índico", "Oceano Pacífico equatorial", "Mar do Caribe"], correctIndex: 2,
    explanation: "El Niño é o aquecimento das águas superficiais do Pacífico equatorial, alterando o clima global." },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function getQuestionsFor(focus: FocusId) {
  const filtered = QUESTIONS.filter((q) => q.focus === focus);
  return shuffle(filtered.length ? filtered : QUESTIONS);
}


export type ScheduleBlock = {
  day: string;
  blocks: { time: string; subject: string; duration: string; type: "Teoria" | "Questões" | "Revisão" | "Simulado" }[];
};

const SUBJECT_MAP: Record<FocusId, string[]> = {
  enem: ["Matemática", "Português", "Redação", "Biologia", "História"],
  policia: ["Direito Constitucional", "Direito Penal", "Raciocínio Lógico", "Português", "Informática"],
  marinha: ["Física", "Matemática", "Inglês", "Português", "Geografia"],
  vestibular: ["Química", "Física", "Matemática", "História", "Literatura"],
};

const DAYS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];

function toMinutes(t?: string | null) {
  if (!t) return null;
  const [h, m] = t.split(":");
  return Number(h) * 60 + Number(m ?? 0);
}

function fmt(min: number) {
  const h = Math.floor(min / 60).toString().padStart(2, "0");
  const m = (min % 60).toString().padStart(2, "0");
  return `${h}:${m}`;
}

/**
 * Generates a 7-day schedule respecting the user's school hours.
 *  - school_days: 1=Mon … 7=Sun (ISO)
 *  - On school days: morning study before school, light review/questions after school.
 *  - On free days / for users with finished school: 3 fuller blocks spread across the day.
 */
export function getSchedule(
  focus: FocusId,
  opts: {
    schoolStatus?: "studying" | "finished" | null;
    schoolStart?: string | null;
    schoolEnd?: string | null;
    schoolDays?: number[] | null;
  } = {},
): ScheduleBlock[] {
  const subs = SUBJECT_MAP[focus];
  const studying = opts.schoolStatus === "studying";
  const schoolDays = new Set(opts.schoolDays ?? [1, 2, 3, 4, 5]);
  const startMin = toMinutes(opts.schoolStart);
  const endMin = toMinutes(opts.schoolEnd);

  return DAYS.map((day, i) => {
    const isoDay = i + 1;
    const isSchool = studying && schoolDays.has(isoDay) && startMin != null && endMin != null;
    const blocks: ScheduleBlock["blocks"] = [];

    if (isSchool) {
      // morning before school
      const beforeStart = Math.max(startMin! - 90, 360); // not earlier than 06:00
      if (startMin! - beforeStart >= 45) {
        blocks.push({ time: fmt(beforeStart), subject: subs[i % subs.length], duration: "1h", type: "Teoria" });
      }
      // right after school
      const afterStart = endMin! + 60;
      if (afterStart <= 21 * 60) {
        blocks.push({ time: fmt(afterStart), subject: subs[(i + 1) % subs.length], duration: "1h", type: "Questões" });
      }
      // evening
      blocks.push({ time: "20:00", subject: subs[(i + 2) % subs.length], duration: "45min", type: i === 5 ? "Simulado" : "Revisão" });
    } else {
      // free day or finished school
      blocks.push({ time: "08:30", subject: subs[i % subs.length], duration: "1h30", type: "Teoria" });
      blocks.push({ time: "14:00", subject: subs[(i + 1) % subs.length], duration: "1h", type: "Questões" });
      blocks.push({ time: "19:30", subject: subs[(i + 2) % subs.length], duration: "45min", type: i === 5 ? "Simulado" : "Revisão" });
    }
    return { day, blocks };
  });
}
