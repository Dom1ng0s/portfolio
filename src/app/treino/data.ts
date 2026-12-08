/* Plano de treino resumido (versão de 08/12/2026).
   Fotos: free-exercise-db (github.com/yuhonas/free-exercise-db), domínio
   público (Unlicense). Cada exercício tem dois quadros, início e fim do
   movimento, em public/treino/<img>-0.webp e -1.webp. */

export type Exercise = {
  name: string;
  sets: string;
  rest: string;
  tip: string;
  img: string;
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
  exercises: Exercise[];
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
    "5 min caminhando · 5× (2 min a 8 km/h + 2 min a 5,5 km/h) · 5 min de volta à calma. Inclinação 0-1%.",
  img: "Running_Treadmill",
};

const INCLINADA: Cardio = {
  when: "depois",
  distance: "2,4-2,7 km",
  title: "Caminhada inclinada",
  time: "25-30 min",
  detail:
    "3 min a 5 km/h · 20-22 min a 5,5-6 km/h com 4-6% · 3-5 min a 4,5 km/h. FC passou de 140? Baixe a inclinação.",
  img: "Walking_Treadmill",
};

export const DAYS: Day[] = [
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
      { name: "Peitoral na parede", time: "30 s cada lado" },
      { name: "Extensão torácica", time: "1 min" },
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
      { name: "Dorsal pendurado na barra", time: "30 s" },
      { name: "Extensão torácica", time: "1 min" },
      { name: "Gato-camelo", time: "10 reps lentas" },
    ],
  },
  {
    id: "sex",
    day: "Sexta",
    group: "Ombro · Braços",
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
      { name: "Bíceps na parede", time: "30 s cada braço" },
      { name: "Tríceps acima da cabeça", time: "30 s cada braço" },
      { name: "Punho em flexão e extensão", time: "30 s cada" },
      { name: "Extensão torácica", time: "1 min" },
    ],
  },
];

export const RULES: { title: string; text: string }[] = [
  { title: "1 hora", text: "5 min de aquecimento, 45 min de séries, 5 min de alongamento." },
  { title: "Aquecimento", text: "2 séries leves do 1º exercício (50% e 70% da carga), 8-10 reps. Não contam." },
  { title: "Descanso", text: "2 min nos compostos, 60-90 s nos isolados. Cronometre." },
  { title: "Esforço", text: "Compostos: pare 1-2 reps antes da falha. Último isolado de cada grupo: até a falha técnica." },
  { title: "Cadência", text: "1-2 s subindo, 2-3 s descendo." },
  { title: "Progressão", text: "Fechou o topo da faixa em todas as séries? +2,5 kg nos compostos, +1-2 kg nos isolados, e volte ao fundo da faixa." },
  { title: "Progressão do cardio", text: "Corrida: quando os 5 blocos ficarem fáceis (FC voltando abaixo de 130 na caminhada), aumente o bloco de corrida para 3 min antes de mexer na velocidade. Caminhada inclinada: suba 1% de inclinação antes de subir a velocidade." },
  { title: "Sem tempo", text: "Corte o último isolado. Nunca o primeiro exercício." },
  { title: "Cardio", text: "Corrida só na segunda e na sexta. Musculação antes do cardio, exceto na quarta, em que a caminhada vem antes para aquecer o joelho." },
];

export const KNEE_ALERTS = [
  "Dor pontual dentro da articulação",
  "Dor que piora série a série",
  "Inchaço ou calor depois do treino",
  "Estalo com dor ou sensação de falha",
];
