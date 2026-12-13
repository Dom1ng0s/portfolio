/* Plano de treino v2 (13/12/2026), bloco de 4 semanas de 14/12/2026 a
   10/01/2027. Substitui o plano de 23/11. Os dois quadros locais por
   movimento são da free-exercise-db (Unlicense); os vídeos são CC0. */

export type Exercise = {
  name: string;
  substitute?: string;
  substituteImg?: string;
  video?: string;
  substituteVideo?: string;
  substituteSets?: string;
  sets: string;
  rest: string;
  tip: string;
  img?: string;
};

export type Cardio = {
  /* A ordem vem do dado: na quarta o aquecimento vem antes. */
  when: "antes" | "depois";
  title: string;
  time: string;
  detail: string;
  /* Dias de corrida mostram os blocos da semana atual do bloco. */
  run?: "seg" | "sex";
};

export type Day = {
  id: string;
  day: string;
  group: string;
  note: string;
  warmup: string;
  exercises: Exercise[];
  core?: Exercise[];
  /* Texto extra abaixo da lista (ex.: como entrar no agachamento). */
  extra?: { title: string; text: string };
  cardio: Cardio;
  /* Cada alongamento leva a própria duração: nem todos são "por lado". */
  stretch: { name: string; time: string }[];
};

const WARMUP =
  "2 séries leves do primeiro exercício (cerca de 50% e 70% da carga de trabalho), 8 a 10 repetições. Não contam como série.";

const RUN_DETAIL =
  "5 min caminhando a 5-6 km/h antes e 5 min a 4,5-5 km/h depois. Inclinação 0-1%. Corrida entre 7,0 e 8,0 km/h, nunca acima de 8,0. FC acima de ~155 por mais de 1-2 min: reduza a velocidade.";

const INCLINADA: Cardio = {
  when: "depois",
  title: "Caminhada inclinada",
  time: "25-30 min",
  detail: "5 a 6 km/h com 4 a 6% de inclinação. Sem corrida.",
};

// Clipes CC0 da coleção versionada, só onde nome e equipamento batem.
const V = (slug: string) => `/treino/video/${slug}.mp4`;

const CORE: Exercise[] = [
  {
    name: "Pallof press na polia", substitute: "Pallof press com elástico", img: "Pallof_Press",
    sets: "3 × 10 cada lado", rest: "45 s",
    tip: "Anti-rotação. Não deixe o tronco girar; se estiver empurrando com o braço, a carga está alta demais.",
  },
  {
    name: "Rollout na roda abdominal", substitute: "Prancha com anilha nas costas", img: "Ab_Roller",
    sets: "3 × 8", substituteSets: "3 × 30 s", rest: "45 s",
    tip: "Anti-extensão. Volte antes de a lombar afundar.",
  },
  {
    name: "Elevação de pernas na paralela", substitute: "Elevação de pernas deitado no banco", img: "Hanging_Leg_Raise",
    sets: "3 × 12", rest: "45 s",
    tip: "Suba as pernas sem balançar o corpo.",
  },
];

export const DAYS: Day[] = [
  {
    id: "seg",
    day: "Segunda",
    group: "Peito · Ombro · Tríceps + abdômen",
    note: "Supino mais pesado da semana. Corrida em blocos depois da musculação.",
    warmup: WARMUP,
    exercises: [
      { name: "Supino reto com barra", substitute: "Supino reto com halteres", substituteVideo: V("dumbbell-bench-press"), sets: "4 × 6-8", rest: "2 min", tip: "Escápulas presas, barra na linha do mamilo", img: "Barbell_Bench_Press_-_Medium_Grip" },
      { name: "Supino inclinado com halteres", substitute: "Supino inclinado na máquina", sets: "3 × 8-10", rest: "90 s", tip: "Banco a 30-40°", img: "Incline_Dumbbell_Press" },
      { name: "Voador (crucifixo máquina)", substitute: "Crossover na polia média", substituteImg: "Cable_Crossover", sets: "3 × 12-15", rest: "60 s", tip: "Segure 1 s na junção das mãos", img: "Butterfly" },
      { name: "Desenvolvimento com halteres", substitute: "Desenvolvimento na máquina", sets: "3 × 8-10", rest: "90 s", tip: "Sentado com apoio, sem arquear a lombar", img: "Dumbbell_Shoulder_Press" },
      { name: "Elevação lateral", substitute: "Elevação lateral na polia unilateral", video: V("dumbbell-lateral-raise"), sets: "3 × 12-15", rest: "60 s", tip: "Até a linha do ombro", img: "Side_Lateral_Raise" },
      { name: "Tríceps testa com barra W", substitute: "Tríceps francês com halter", video: V("ez-bar-skullcrusher"), sets: "3 × 10-12", rest: "90 s", tip: "Cotovelos fixos", img: "EZ-Bar_Skullcrusher" },
      { name: "Tríceps na polia com corda", substitute: "Tríceps barra reta na polia", sets: "3 × 12-15", rest: "60 s", tip: "Abra a corda no fim, última série até a falha", img: "Triceps_Pushdown_-_Rope_Attachment" },
    ],
    core: CORE,
    cardio: { when: "depois", title: "Corrida em blocos", time: "30 min", detail: RUN_DETAIL, run: "seg" },
    stretch: [
      { name: "Peitoral na quina da parede", time: "30 s cada lado" },
      { name: "Extensão torácica no rolo ou no banco", time: "1 min" },
      { name: "Tríceps acima da cabeça", time: "30 s cada braço" },
      { name: "Trapézio, inclinando a cabeça", time: "30 s cada lado" },
    ],
  },
  {
    id: "ter",
    day: "Terça",
    group: "Costas · Bíceps",
    note: "O dia da postura. Não corte o face pull nem as remadas.",
    warmup: WARMUP,
    exercises: [
      { name: "Puxada frontal aberta", substitute: "Barra fixa no graviton (com auxílio)", sets: "4 × 8-10", rest: "2 min", tip: "Puxe com os cotovelos", img: "Wide-Grip_Lat_Pulldown" },
      { name: "Remada curvada com barra", substitute: "Remada na máquina, pegada neutra", video: V("bent-over-row"), sets: "3 × 8-10", rest: "2 min", tip: "Coluna neutra", img: "Bent_Over_Barbell_Row" },
      { name: "Remada unilateral com halter", substitute: "Remada na polia baixa unilateral", sets: "3 × 10-12", rest: "90 s", tip: "Sem torcer o tronco", img: "One-Arm_Dumbbell_Row" },
      { name: "Pulldown com braço reto", substitute: "Pullover na polia alta", video: V("straight-arm-lat-pull-down"), sets: "3 × 15", rest: "60 s", tip: "Isola o dorsal", img: "Straight-Arm_Pulldown" },
      { name: "Face pull na polia", substitute: "Crucifixo inverso na máquina", sets: "3 × 15", rest: "60 s", tip: "Postural. Puxe até a altura dos olhos", img: "Face_Pull" },
      { name: "Rosca direta com barra", substitute: "Rosca direta na polia baixa", video: V("standing-barbell-curl"), sets: "3 × 8-10", rest: "90 s", tip: "Cotovelo colado no tronco", img: "Barbell_Curl" },
      { name: "Rosca martelo", substitute: "Rosca inclinada com halteres", substituteVideo: V("incline-dumbbell-curl"), sets: "2 × 12", rest: "45 s", tip: "Pega neutra", img: "Hammer_Curls" },
    ],
    cardio: INCLINADA,
    stretch: [
      { name: "Gato-camelo", time: "10 reps lentas" },
      { name: "Peitoral na parede", time: "30 s cada lado" },
      { name: "Flexor do quadril em meio ajoelhado, no colchonete", time: "30 s cada lado" },
    ],
  },
  {
    id: "qua",
    day: "Quarta",
    group: "Perna completa + abdômen",
    note: "Volta o agachamento com amplitude cheia.",
    warmup: `8 min de bike leve e 2 min de mobilidade de tornozelo e quadril. Depois, ${WARMUP.charAt(0).toLowerCase()}${WARMUP.slice(1)}`,
    exercises: [
      { name: "Agachamento", substitute: "Agachamento no Smith, pés à frente", substituteImg: "Smith_Machine_Squat", sets: "4 × 8-10", rest: "2 min", tip: "Goblet com halter nas semanas 1 e 2; Smith ou barra a partir da semana 3. Desça até a coxa ficar paralela ao chão ou abaixo, se calcanhar e coluna aguentarem", img: "Goblet_Squat" },
      { name: "Leg press 45°", substitute: "Hack machine", video: V("leg-press"), sets: "3 × 10-12", rest: "2 min", tip: "Amplitude confortável", img: "Leg_Press" },
      { name: "Stiff com halteres", substitute: "Hiperextensão no banco 45°", sets: "3 × 10-12", rest: "90 s", tip: "O movimento vem do quadril", img: "Stiff-Legged_Dumbbell_Deadlift" },
      { name: "Mesa flexora", substitute: "Cadeira flexora sentada", substituteVideo: V("seated-leg-curl"), sets: "3 × 12", rest: "90 s", tip: "Controle a descida", img: "Lying_Leg_Curls" },
      { name: "Cadeira extensora", substitute: "Leg press unilateral", sets: "3 × 12-15", rest: "60 s", tip: "Amplitude completa, carga moderada", img: "Leg_Extensions" },
      { name: "Elevação pélvica", substitute: "Máquina de glúteo (extensão de quadril)", video: V("barbell-hip-thrust"), sets: "3 × 12", rest: "60 s", tip: "Contraia o glúteo no topo", img: "Barbell_Hip_Thrust" },
      { name: "Panturrilha em pé", substitute: "Panturrilha no leg press", substituteVideo: V("45-degree-leg-press-calf-raise"), sets: "4 × 15", rest: "45 s", tip: "Pausa de 1 s no topo e embaixo", img: "Standing_Calf_Raises" },
    ],
    extra: {
      title: "Como entrar no agachamento",
      text: "Semanas 1 e 2: carga que deixe 3 a 4 repetições de sobra, sem buscar recorde. Semanas 3 e 4: suba só se fechar o topo da faixa em todas as séries (+2,5 kg). Espere dor muscular forte no começo, em quadríceps e glúteo, que passa em 2 a 3 dias. Se a corrida de sexta vier pesada, reduza o bloco de corrida, não o agachamento. A abdução saiu para caber na hora; volta se sobrar tempo.",
    },
    core: CORE,
    cardio: {
      when: "antes",
      title: "Bike leve",
      time: "8 min",
      detail: "Aquecimento antes da musculação, mais 2 min de mobilidade. Sem bike livre: caminhada leve a 5 km/h por 10 a 15 min.",
    },
    stretch: [
      { name: "Posterior sentado", time: "30 s cada perna" },
      { name: "Quadríceps em pé", time: "30 s cada perna" },
      { name: "Panturrilha na parede", time: "30 s cada perna" },
    ],
  },
  {
    id: "qui",
    day: "Quinta",
    group: "Peito · Costas",
    note: "Volume moderado. Alterne empurrar e puxar para caber na hora.",
    warmup: WARMUP,
    exercises: [
      { name: "Supino inclinado com halteres", substitute: "Supino inclinado na máquina", sets: "4 × 8-10", rest: "90 s", tip: "Carga moderada, não repita o pesado de segunda", img: "Incline_Dumbbell_Press" },
      { name: "Puxada frontal aberta", substitute: "Puxada com pegada neutra (triângulo)", sets: "4 × 8-10", rest: "90 s", tip: "Puxe com os cotovelos", img: "Wide-Grip_Lat_Pulldown" },
      { name: "Supino reto na máquina", substitute: "Supino reto no Smith", sets: "3 × 10-12", rest: "60 s", tip: "Alivia o ombro na segunda sessão de peito", img: "Leverage_Chest_Press" },
      { name: "Remada sentada na máquina", substitute: "Remada na polia baixa com triângulo", sets: "3 × 10-12", rest: "60 s", tip: "Sem balançar o tronco", img: "Seated_Cable_Rows" },
      { name: "Crossover na polia", substitute: "Voador (crucifixo máquina)", substituteImg: "Butterfly", sets: "3 × 12-15", rest: "60 s", tip: "Carga leve, foco no peitoral", img: "Cable_Crossover" },
      { name: "Remada unilateral com halter", substitute: "Remada na polia baixa unilateral", sets: "3 × 10-12", rest: "60 s", tip: "Sem torcer o tronco", img: "One-Arm_Dumbbell_Row" },
      { name: "Face pull", substitute: "Crucifixo inverso na máquina", sets: "2 × 15", rest: "45 s", tip: "Postural. Se faltar tempo, é o primeiro a cortar nesta sessão", img: "Face_Pull" },
    ],
    cardio: INCLINADA,
    stretch: [
      { name: "Peitoral na parede", time: "30 s cada lado" },
      { name: "Dorsal pendurado na barra", time: "30 s" },
      { name: "Extensão torácica", time: "1 min" },
      { name: "Gato-camelo", time: "10 reps lentas" },
    ],
  },
  {
    id: "sex",
    day: "Sexta",
    group: "Ombro · Braços · Antebraço",
    note: "Quase tudo isolado: carga menor, descanso curto. Corrida em blocos depois.",
    warmup: WARMUP,
    exercises: [
      { name: "Desenvolvimento com halteres", substitute: "Desenvolvimento na máquina", sets: "4 × 8-10", rest: "90 s", tip: "Único composto do dia, vem primeiro", img: "Dumbbell_Shoulder_Press" },
      { name: "Elevação lateral", substitute: "Elevação lateral na máquina", video: V("dumbbell-lateral-raise"), sets: "3 × 12-15", rest: "60 s", tip: "Até a linha do ombro", img: "Side_Lateral_Raise" },
      { name: "Rosca direta com barra W", substitute: "Rosca Scott na máquina", sets: "3 × 8-10", rest: "60 s", tip: "Cotovelo colado no tronco", img: "EZ-Bar_Curl" },
      { name: "Tríceps na polia com corda", substitute: "Mergulho na máquina", sets: "3 × 12-15", rest: "60 s", tip: "Abra a corda embaixo", img: "Triceps_Pushdown_-_Rope_Attachment" },
      { name: "Rosca martelo", substitute: "Rosca martelo na polia com corda", sets: "3 × 12", rest: "45 s", tip: "Pega neutra", img: "Hammer_Curls" },
      { name: "Tríceps francês unilateral", substitute: "Tríceps testa com halteres", sets: "2 × 15", rest: "45 s", tip: "Até a falha técnica", img: "Standing_One-Arm_Dumbbell_Triceps_Extension" },
      { name: "Rosca de punho (flexão e invertida)", substitute: "Rosca de punho na polia baixa", sets: "2 × 15 cada", rest: "45 s", tip: "Carga bem leve na invertida", img: "Palms-Up_Dumbbell_Wrist_Curl_Over_A_Bench" },
    ],
    cardio: { when: "depois", title: "Corrida em blocos", time: "30 min", detail: RUN_DETAIL, run: "sex" },
    stretch: [
      { name: "Bíceps na parede", time: "30 s cada braço" },
      { name: "Tríceps acima da cabeça", time: "30 s cada braço" },
      { name: "Punho em flexão e extensão", time: "30 s cada" },
      { name: "Extensão torácica", time: "1 min" },
    ],
  },
];

/* Fim de semana */
export const WEEKEND = {
  saturday: "Descanso. Nas semanas 2 e 3, se faltou a academia no feriado de sexta, o treino de sexta vem pra cá.",
  sunday: {
    title: "Descanso ou leve",
    time: "30-40 min",
    detail: "Bike fácil ou caminhada, FC abaixo de ~130. Sem corrida nestas 4 semanas.",
    img: "Bicycling_Stationary",
  },
  tasks: [
    "Fechar a média da FC de repouso da semana (aba Diário e Fadiga, coluna M)",
    "Preencher sono e energia da semana (aba Diário e Fadiga)",
  ],
};

/* Bloco de 4 semanas: corrida e coleta (14/12/2026 a 10/01/2027). */
export type BlockWeek = { n: number; start: string; end: string; label: string; seg: string; sex: string; note: string };

export const BLOCK: BlockWeek[] = [
  { n: 1, start: "2026-12-14", end: "2026-12-20", label: "14/12 a 20/12", seg: "5 × (2 min corre + 2 min caminha)", sex: "5 × (2 + 2)", note: "Velocidade de corrida entre 7,0 e 8,0 km/h" },
  { n: 2, start: "2026-12-21", end: "2026-12-27", label: "21/12 a 27/12", seg: "5 × (3 + 2)", sex: "5 × (2 + 2)", note: "Sexta 25/12 é feriado: se não for à academia, faça no sábado" },
  { n: 3, start: "2026-12-28", end: "2027-01-03", label: "28/12 a 03/01", seg: "5 × (3 + 2)", sex: "5 × (3 + 2)", note: "Sexta 01/01 é feriado, mesma regra" },
  { n: 4, start: "2027-01-04", end: "2027-01-10", label: "04/01 a 10/01", seg: "5 × (2 + 2)", sex: "5 × (2 + 2)", note: "Descarga: semana leve" },
];

/* Semana do bloco para uma data local (AAAA-MM-DD), ou null fora do bloco. */
export function blockWeek(iso: string): BlockWeek | null {
  return BLOCK.find((w) => iso >= w.start && iso <= w.end) ?? null;
}

export const RUN_RULES = [
  "Em toda corrida: 5 min caminhando a 5-6 km/h antes e 5 min a 4,5-5 km/h depois, inclinação 0-1%.",
  "Limite de velocidade nestas semanas: 8,0 km/h.",
  "Não repita o bloco contínuo de uns 4 min a 9 km/h de 07/12 (a FC chegou a 173 sem estabilizar).",
  "FC acima de ~155 por mais de 1-2 min: reduza a velocidade. A faixa de ~125 a 150 bpm é provisória para corrida fácil.",
  "A progressão é gradual porque tendão e osso demoram mais que o fôlego e o músculo para se adaptar a volume novo.",
];

export const RECORD: { what: string; where: string; when: string }[] = [
  { what: "Velocidade da esteira de cada corrida", where: "Cardio e Joelho, coluna H", when: "No fim da corrida" },
  { what: "Desconforto do joelho de 0 a 10 (opcional)", where: "Cardio e Joelho, coluna F", when: "No fim da corrida" },
  { what: "FC média e de pico", where: "Cardio e Joelho, coluna E", when: "Depois da sessão" },
  { what: "Cargas e repetições", where: "Abas Segunda a Sexta", when: "Durante o treino" },
  { what: "FC de repouso (média da semana)", where: "Diário e Fadiga, coluna M", when: "No domingo" },
  { what: "Sono e energia", where: "Diário e Fadiga", when: "No domingo" },
];

export const RESTING_HR = [
  "Meça de 5 a 7 manhãs por semana, na mesma hora, assim que acordar: antes de levantar, de olhar o celular e de tomar café.",
  "Deite de costas e fique parado 3 a 5 min respirando normalmente.",
  "Meça no relógio (FC do Zepp, espere estabilizar) ou conte a pulsação no pulso por 60 s.",
  "Anote e marque \"dormi mal\" ou \"bebi ontem\" se for o caso. Esses dias sobem o valor e não representam o seu repouso.",
  "Use a média dos dias normais como valor da semana. Acima de 90 bpm em vários dias, vale comentar com um médico.",
];

export const CLOSING = [
  "Exporte os arquivos do relógio para a pasta Fitness/Relógio do Drive.",
  "Preencha a semana 4 na planilha.",
  "Responda: existe prova ou data? Quantos dias por semana aceita correr? Mantém 5 dias de musculação ou aceita 4? O domingo está livre para um longão?",
  "Com os dados sai o plano de 20 semanas até os 21 km. A revisão deste plano cai na mesma janela (04 a 18/01/2027).",
];

export const ASSUMPTIONS = [
  "5 dias de musculação, 2 corridas por semana (segunda e sexta) e domingo livre ou leve.",
  "Sem prova marcada ainda.",
  "Cargas nunca são inventadas: as iniciais ficam em branco na planilha e você preenche.",
];

export const RULES: { title: string; text: string }[] = [
  { title: "1 hora de musculação", text: "5 min de aquecimento, 45 a 48 min de séries, 5 min de alongamento. O cardio é adicional." },
  { title: "Descanso", text: "2 min nos compostos, 60 a 90 s nos isolados. Cronometre." },
  { title: "Esforço", text: "Pare 1 a 2 reps antes da falha nos compostos; o último isolado de cada grupo vai até a falha técnica." },
  { title: "Cadência", text: "1 a 2 s subindo, 2 a 3 s descendo." },
  { title: "Progressão", text: "Fechou o topo da faixa em todas as séries? Na próxima sessão, +2,5 kg nos compostos, +1 a 2 kg nos isolados, e volte ao fundo da faixa. Exceção: o agachamento nas 2 primeiras semanas (ver quarta)." },
  { title: "Se faltar tempo", text: "Corte o último isolado, nunca o primeiro exercício." },
  { title: "Substituto", text: "Use quando o aparelho estiver ocupado ou o movimento incomodar. Mesmas séries, reps e descanso (a prancha no lugar do rollout é 3 × 30 s). Escolha um e progrida nele." },
  { title: "Anotações", text: "Anote carga e repetições de cada série na aba do dia, na planilha. Grave todas as sessões no Zepp com o tipo certo de atividade; esqueceu, anote \"sem relógio\"." },
  { title: "Cardio", text: "Corrida só na segunda e na sexta, depois da musculação. Na quarta o aquecimento de bike vem antes." },
  { title: "Joelho", text: "Liberado pelo fisioterapeuta e pelo ortopedista. Se algo doer durante um exercício ou a corrida, pare, caminhe e troque pelo substituto." },
  { title: "Postura", text: "Face pull na terça e na quinta, extensão torácica em quatro dos cinco dias, alongamento de peitoral sempre que treinar peito ou ombro." },
  { title: "O que você troca", text: "A corrida e a perna nova disputam recuperação com peito e braços. O volume de cima fica, mas espere progressão de carga um pouco mais lenta e coma o suficiente." },
];
