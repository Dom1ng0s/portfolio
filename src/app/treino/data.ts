/* A ficha preserva os conjuntos de imagens existentes e aplica abaixo a
   prescrição integral fornecida em 10/12/2026. Os dois quadros locais por
   movimento são da free-exercise-db (Unlicense); não são vídeos. */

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
  /* A ordem vem do dado: na quarta a caminhada aquece o joelho antes. */
  when: "antes" | "depois";
  title: string;
  time: string;
  distance: string;
  detail: string;
  img: string;
};

export type Day = {
  id: string;
  day: string;
  group: string;
  note: string;
  warmup?: string;
  exercises: Exercise[];
  core?: Exercise[];
  cardio: Cardio;
  /* Cada alongamento leva a própria duração: nem todos são "por lado". */
  stretch: { name: string; time: string }[];
};

const BLOCOS: Cardio = {
  when: "depois",
  distance: "3,0-3,3 km",
  title: "Corrida em blocos",
  time: "30 min",
  detail:
    "5 min caminhando a 5-6 km/h · 5× (2 min correndo a 8 km/h + 2 min caminhando a 5,5 km/h) · 5 min caminhando a 4,5-5 km/h. Corrida na inclinação 0-1%.",
  img: "Running_Treadmill",
};

const INCLINADA: Cardio = {
  when: "depois",
  distance: "2,4-2,7 km",
  title: "Caminhada inclinada",
  time: "25-30 min",
  detail:
    "Caminhada a 5-6 km/h com 4-6% de inclinação. Sem corrida.",
  img: "Walking_Treadmill",
};

const BASE_DAYS: Day[] = [
  {
    id: "seg",
    day: "Segunda",
    group: "Peito · Ombro · Tríceps",
    note: "Supino mais pesado da semana. Chegue descansado.",
    exercises: [
      { name: "Supino reto com barra", sets: "4 × 6-8", rest: "2 min", tip: "Escápulas presas, barra na linha do mamilo", img: "Barbell_Bench_Press_-_Medium_Grip" },
      { name: "Supino inclinado com halteres", sets: "3 × 8-10", rest: "90 s", tip: "Banco a 30-40°", img: "Incline_Dumbbell_Press" },
      { name: "Voador (crucifixo máquina)", sets: "3 × 12-15", rest: "60 s", tip: "Segure 1 s com as mãos juntas", img: "Butterfly" },
      { name: "Desenvolvimento com halteres", sets: "3 × 8-10", rest: "90 s", tip: "Sentado, sem arquear a lombar", img: "Dumbbell_Shoulder_Press" },
      { name: "Elevação lateral", sets: "3 × 12-15", rest: "60 s", tip: "Até a linha do ombro, não acima", img: "Side_Lateral_Raise" },
      { name: "Tríceps testa (barra W)", sets: "3 × 10-12", rest: "90 s", tip: "Cotovelos fixos", img: "EZ-Bar_Skullcrusher" },
      { name: "Tríceps corda", sets: "3 × 12-15", rest: "60 s", tip: "Abra a corda no fim. Última série até a falha", img: "Triceps_Pushdown_-_Rope_Attachment" },
    ],
    cardio: BLOCOS,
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
    exercises: [
      { name: "Puxada frontal aberta", sets: "4 × 8-10", rest: "2 min", tip: "Peito pra frente, puxe com os cotovelos", img: "Wide-Grip_Lat_Pulldown" },
      { name: "Remada curvada com barra", sets: "3 × 8-10", rest: "2 min", tip: "Coluna neutra. Lombar cansou? Use a máquina", img: "Bent_Over_Barbell_Row" },
      { name: "Remada unilateral", sets: "3 × 10-12", rest: "90 s", tip: "Apoio no banco, sem torcer o tronco", img: "One-Arm_Dumbbell_Row" },
      { name: "Pulldown braço reto", sets: "3 × 15", rest: "60 s", tip: "Isola o dorsal", img: "Straight-Arm_Pulldown" },
      { name: "Face pull", sets: "3 × 15", rest: "60 s", tip: "Puxe até a altura dos olhos", img: "Face_Pull" },
      { name: "Rosca direta com barra", sets: "3 × 8-10", rest: "90 s", tip: "Cotovelo colado no tronco", img: "Barbell_Curl" },
      { name: "Rosca martelo", sets: "2 × 12", rest: "45 s", tip: "Pega neutra", img: "Hammer_Curls" },
    ],
    cardio: INCLINADA,
    stretch: [
      { name: "Gato-camelo", time: "10 reps lentas" },
      { name: "Peitoral na parede", time: "30 s cada lado" },
      { name: "Flexor do quadril, meio ajoelhado", time: "30 s cada lado" },
    ],
  },
  {
    id: "qua",
    day: "Quarta",
    group: "Perna",
    note: "Montado em volta do joelho: sem amplitude máxima, sem agachamento pesado.",
    exercises: [
      { name: "Leg press 45°", sets: "4 × 10-12", rest: "2 min", tip: "Desça até onde não incomoda (~90°). Não trave o joelho", img: "Leg_Press" },
      { name: "Stiff com halteres", sets: "3 × 10-12", rest: "90 s", tip: "Movimento vem do quadril", img: "Stiff-Legged_Dumbbell_Deadlift" },
      { name: "Mesa flexora", sets: "3 × 12", rest: "90 s", tip: "Posterior forte protege o joelho", img: "Lying_Leg_Curls" },
      { name: "Cadeira extensora", sets: "3 × 15", rest: "60 s", tip: "Leve, só do meio ao topo. Doeu? Pula", img: "Leg_Extensions" },
      { name: "Elevação pélvica", sets: "3 × 12", rest: "60 s", tip: "Glúteo sem carga no joelho", img: "Barbell_Hip_Thrust" },
      { name: "Abdução na máquina", sets: "3 × 15", rest: "45 s", tip: "Glúteo médio estabiliza o joelho", img: "Thigh_Abductor" },
      { name: "Panturrilha em pé", sets: "4 × 15", rest: "45 s", tip: "Pausa 1 s em cima e embaixo", img: "Standing_Calf_Raises" },
    ],
    cardio: {
      when: "antes",
      distance: "0,8-1,2 km",
      title: "Caminhada leve",
      time: "10-15 min",
      detail: "5 km/h para aquecer o joelho, mais mobilidade de tornozelo e quadril.",
      img: "Walking_Treadmill",
    },
    stretch: [
      { name: "Posterior sentado", time: "30 s cada perna" },
      { name: "Quadríceps em pé, sem forçar", time: "30 s cada perna" },
      { name: "Panturrilha na parede", time: "30 s cada perna" },
    ],
  },
  {
    id: "qui",
    day: "Quinta",
    group: "Peito · Costas",
    note: "Volume moderado. Alterne empurrar e puxar para caber na hora.",
    exercises: [
      { name: "Supino inclinado com halteres", sets: "4 × 8-10", rest: "90 s", tip: "Carga moderada, não repita o pesado de segunda", img: "Incline_Dumbbell_Press" },
      { name: "Puxada frontal aberta", sets: "4 × 8-10", rest: "90 s", tip: "Peito pra frente, puxe com os cotovelos", img: "Wide-Grip_Lat_Pulldown" },
      { name: "Supino reto na máquina", sets: "3 × 10-12", rest: "60 s", tip: "Alivia o ombro", img: "Leverage_Chest_Press" },
      { name: "Remada sentada", sets: "3 × 10-12", rest: "60 s", tip: "Escápulas pra trás, sem balançar", img: "Seated_Cable_Rows" },
      { name: "Crossover na polia", sets: "3 × 12-15", rest: "60 s", tip: "Carga leve, sinta o peitoral", img: "Cable_Crossover" },
      { name: "Remada unilateral", sets: "3 × 10-12", rest: "60 s", tip: "Sem torcer o tronco", img: "One-Arm_Dumbbell_Row" },
      { name: "Face pull", sets: "2 × 15", rest: "45 s", tip: "Puxe até a altura dos olhos", img: "Face_Pull" },
    ],
    cardio: INCLINADA,
    stretch: [
      { name: "Peitoral na parede", time: "30 s cada lado" },
      { name: "Dorsal pendurado na barra ou puxando a máquina", time: "30 s" },
      { name: "Extensão torácica", time: "1 min" },
      { name: "Gato-camelo", time: "10 reps lentas" },
    ],
  },
  {
    id: "sex",
    day: "Sexta",
    group: "Ombro · Braços · Antebraço",
    note: "Quase tudo isolado: carga menor, descanso curto.",
    exercises: [
      { name: "Desenvolvimento com halteres", sets: "4 × 8-10", rest: "90 s", tip: "Único composto do dia", img: "Dumbbell_Shoulder_Press" },
      { name: "Elevação lateral", sets: "3 × 12-15", rest: "60 s", tip: "Pode ser na polia, unilateral", img: "Side_Lateral_Raise" },
      { name: "Rosca direta (barra W)", sets: "3 × 8-10", rest: "60 s", tip: "Cotovelo colado no tronco", img: "EZ-Bar_Curl" },
      { name: "Tríceps corda", sets: "3 × 12-15", rest: "60 s", tip: "Abra a corda embaixo", img: "Triceps_Pushdown_-_Rope_Attachment" },
      { name: "Rosca martelo", sets: "3 × 12", rest: "45 s", tip: "Pega neutra", img: "Hammer_Curls" },
      { name: "Tríceps francês unilateral", sets: "2 × 15", rest: "45 s", tip: "Até a falha técnica", img: "Standing_One-Arm_Dumbbell_Triceps_Extension" },
      { name: "Rosca de punho", sets: "2 × 15 cada", rest: "45 s", tip: "Flexão e invertida. Leve na invertida", img: "Palms-Up_Dumbbell_Wrist_Curl_Over_A_Bench" },
    ],
    cardio: BLOCOS,
    stretch: [
      { name: "Bíceps na parede com braço estendido", time: "30 s cada braço" },
      { name: "Tríceps acima da cabeça", time: "30 s cada braço" },
      { name: "Punho em flexão e extensão", time: "30 s cada" },
      { name: "Extensão torácica", time: "1 min" },
    ],
  },
];

// A ordem, os substitutos e as observações seguem a ficha fornecida pelo usuário.
// As imagens locais são quadros ilustrativos do movimento, não vídeos.
const PRESCRIPTION: [string, string, string, string?][][] = [
  [
    ["Supino reto com barra", "Supino reto com halteres", "Escápulas presas, barra na linha do mamilo"],
    ["Supino inclinado com halteres", "Supino inclinado na máquina", "Banco a 30-40°, não mais que isso"],
    ["Voador (crucifixo máquina)", "Crossover na polia média", "Segure 1 s na junção das mãos", "Cable_Crossover"],
    ["Desenvolvimento com halteres", "Desenvolvimento na máquina", "Sentado com apoio, sem arquear a lombar"],
    ["Elevação lateral", "Elevação lateral na polia unilateral", "Até a linha do ombro, nem um dedo acima"],
    ["Tríceps testa com barra W", "Tríceps francês com halter", "Cotovelos fixos, só o antebraço se move"],
    ["Tríceps na polia com corda", "Tríceps barra reta na polia", "Abra a corda no fim, última série até a falha"],
  ],
  [
    ["Puxada frontal aberta", "Barra fixa no graviton (com auxílio)", "Peito pra frente, puxe com os cotovelos"],
    ["Remada curvada com barra", "Remada na máquina, pegada neutra", "Coluna neutra. Se a lombar cansar, troque pela máquina"],
    ["Remada unilateral com halter", "Remada na polia baixa unilateral", "Apoio no banco, sem torcer o tronco"],
    ["Pulldown com braço reto", "Pullover na polia alta", "Isola o dorsal sem envolver o bíceps"],
    ["Face pull na polia", "Crucifixo inverso na máquina", "Postural. Puxe até a altura dos olhos"],
    ["Rosca direta com barra", "Rosca direta na polia baixa", "Cotovelo colado no tronco"],
    ["Rosca martelo", "Rosca inclinada com halteres", "Pega neutra, pega o braquial"],
  ],
  [
    ["Leg press 45°", "Agachamento no Smith, pés à frente", "Desça até onde não incomoda, geralmente 90°. Não estenda travando o joelho"],
    ["Stiff com halteres", "Hiperextensão no banco 45°", "Joelho quase reto, movimento vem do quadril"],
    ["Mesa flexora", "Cadeira flexora sentada", "Posterior forte protege o joelho"],
    ["Cadeira extensora", "Leg press unilateral leve, amplitude parcial", "Carga leve, só do meio do curso ao topo. Doeu? Pula"],
    ["Elevação pélvica", "Máquina de glúteo (extensão de quadril)", "Glúteo sem exigir nada do joelho"],
    ["Abdução na máquina", "Abdução na polia com caneleira", "Glúteo médio, estabiliza o joelho a médio prazo"],
    ["Panturrilha em pé", "Panturrilha no leg press", "Pausa 1 s no topo e 1 s embaixo"],
  ],
  [
    ["Supino inclinado com halteres", "Supino inclinado na máquina", "Principal do dia. Carga moderada, não repita o pesado de segunda"],
    ["Puxada frontal aberta", "Puxada com pegada neutra (triângulo)", "Peito pra frente, puxe com os cotovelos"],
    ["Supino reto na máquina", "Supino reto no Smith", "Máquina alivia o ombro na segunda sessão da semana"],
    ["Remada sentada na máquina", "Remada na polia baixa com triângulo", "Escápulas pra trás, sem balançar o tronco"],
    ["Crossover na polia", "Voador (crucifixo máquina)", "Foco em sentir o peitoral, carga leve", "Butterfly"],
    ["Remada unilateral com halter", "Remada na polia baixa unilateral", "Apoio no banco, sem torcer o tronco"],
    ["Face pull", "Crucifixo inverso na máquina", "Postural. Puxe até a altura dos olhos"],
  ],
  [
    ["Desenvolvimento com halteres", "Desenvolvimento na máquina", "Único composto do dia, vem primeiro"],
    ["Elevação lateral", "Elevação lateral na máquina", "Pode ser na polia unilateral pra variar de segunda"],
    ["Rosca direta com barra W", "Rosca Scott na máquina", "Cotovelo colado no tronco"],
    ["Tríceps na polia com corda", "Mergulho na máquina", "Abra a corda embaixo"],
    ["Rosca martelo", "Rosca martelo na polia com corda", "Pega neutra, pega o braquial"],
    ["Tríceps francês unilateral", "Tríceps testa com halteres", "Até a falha técnica"],
    ["Rosca de punho (flexão e invertida)", "Rosca de punho na polia baixa", "Antebraço apoiado no banco, carga bem leve na invertida"],
  ],
];

const WARMUP = "2 séries leves do primeiro exercício (cerca de 50% e 70% da carga de trabalho), 8 a 10 repetições. Não contam como séries válidas.";

// Clipes CC0 da coleção versionada. Só movimentos com correspondência de nome e equipamento.
const VIDEO_BASE = "/treino/video/";
const VIDEOS: Record<string, string> = {
  "Side_Lateral_Raise": "dumbbell-lateral-raise",
  "EZ-Bar_Skullcrusher": "ez-bar-skullcrusher",
  "Bent_Over_Barbell_Row": "bent-over-row",
  "Barbell_Curl": "standing-barbell-curl",
  "Straight-Arm_Pulldown": "straight-arm-lat-pull-down",
  "Barbell_Hip_Thrust": "barbell-hip-thrust",
  "Leg_Press": "leg-press",
};
const SUBSTITUTE_VIDEOS: Record<string, string> = {
  "Supino reto com halteres": "dumbbell-bench-press",
  "Rosca inclinada com halteres": "incline-dumbbell-curl",
  "Cadeira flexora sentada": "seated-leg-curl",
  "Panturrilha no leg press": "45-degree-leg-press-calf-raise",
  "Abdução na polia com caneleira": "cable-hip-abduction",
};

const CORE_EXERCISES: Exercise[] = [
  {
    name: "Pallof press na polia", substitute: "Mesmo movimento com elástico",
    sets: "3 × 10 cada lado", rest: "45 s",
    tip: "Anti-rotação, com transferência para o corte. Não deixe o tronco girar; se estiver empurrando com o braço, a carga está alta demais.",
  },
  {
    name: "Rollout na roda abdominal", substitute: "Prancha com anilha nas costas",
    sets: "3 × 8", substituteSets: "3 × 30 s", rest: "45 s",
    tip: "Anti-extensão.",
  },
  {
    name: "Elevação de pernas na paralela", substitute: "Elevação de pernas deitado no banco",
    sets: "3 × 12", rest: "45 s",
    tip: "Flexor de quadril; puxa a perna no sprint.",
  },
];

export const DAYS: Day[] = BASE_DAYS.map((day, dayIndex) => ({
  ...day,
  core: dayIndex === 0 || dayIndex === 2 ? CORE_EXERCISES : undefined,
  warmup: dayIndex === 2
    ? `8 min de bike leve e mobilidade de tornozelo e quadril. ${WARMUP}`
    : WARMUP,
  cardio: dayIndex === 2 ? {
    when: "antes", title: "Caminhada leve", time: "10-15 min", distance: "5 km/h",
    detail: "Esteira a 5 km/h, só como aquecimento antes da musculação.", img: "Walking_Treadmill",
  } : day.cardio,
  stretch: dayIndex === 1
    ? [day.stretch[0], day.stretch[1], { name: "Flexor do quadril em meio ajoelhado, com colchonete sob o joelho dolorido", time: "30 s cada lado" }]
    : dayIndex === 2
      ? [day.stretch[0], { name: "Quadríceps em pé segurando o tornozelo, sem forçar o joelho", time: "30 s cada perna" }, day.stretch[2]]
      : day.stretch,
  exercises: day.exercises.map((exercise, index) => {
    const [name, substitute, tip, substituteImg] = PRESCRIPTION[dayIndex][index];
    return {
      ...exercise, name, substitute, tip, substituteImg,
      video: exercise.img && VIDEOS[exercise.img] ? `${VIDEO_BASE}${VIDEOS[exercise.img]}.mp4` : undefined,
      substituteVideo: SUBSTITUTE_VIDEOS[substitute] ? `${VIDEO_BASE}${SUBSTITUTE_VIDEOS[substitute]}.mp4` : undefined,
    };
  }),
}));

export const RULES: { title: string; text: string }[] = [
  { title: "1 hora de musculação", text: "Cerca de 5 min de aquecimento, 45 a 48 min de séries e 5 min de alongamento. O cardio é adicional." },
  { title: "Aquecimento", text: "2 séries leves do 1º exercício (50% e 70% da carga), 8-10 reps. Não contam." },
  { title: "Descanso", text: "2 min nos compostos, 60-90 s nos isolados. Cronometre." },
  { title: "Esforço", text: "Compostos: pare 1-2 reps antes da falha. Último isolado de cada grupo: até a falha técnica." },
  { title: "Cadência", text: "1-2 s subindo, 2-3 s descendo." },
  { title: "Progressão", text: "Fechou o topo da faixa em todas as séries? +2,5 kg nos compostos, +1-2 kg nos isolados, e volte ao fundo da faixa." },
  { title: "Progressão do cardio", text: "Quando os 5 blocos de corrida ficarem confortáveis (FC voltando abaixo de 130 na caminhada), aumente o bloco de corrida para 3 min antes de mexer na velocidade." },
  { title: "Sem tempo", text: "Corte o último isolado. Nunca o primeiro exercício." },
  { title: "Substitutos", text: "Use as mesmas séries, repetições e descanso, exceto a prancha no lugar do rollout (3 × 30 s). Recalibre a carga; escolha um movimento e progrida nele, sem alternar a cada sessão." },
  { title: "Anotações", text: "Anote carga e repetições de cada série para acompanhar a progressão fora desta ficha." },
  { title: "Cardio", text: "Corrida só na segunda e na sexta. Musculação antes do cardio, exceto na quarta, em que a caminhada vem antes para aquecer o joelho." },
];

export const KNEE_ALERTS = [
  "Dor pontual dentro da articulação",
  "Dor que piora série a série",
  "Inchaço ou calor depois do treino",
  "Estalo com dor ou sensação de falha",
];
