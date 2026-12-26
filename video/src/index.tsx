import { AbsoluteFill, Composition, Img, Sequence, interpolate, registerRoot, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

const NAVY = "#132238";
const ICE = "#eef5f3";
const SAGE = "#a9c8bd";
const FONT = "Georgia, serif";

function Card({ title, sub }: { title: string; sub: string }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: 110, background: NAVY, color: ICE, fontFamily: FONT }}>
      <div style={{ opacity: enter, transform: `translateY(${(1 - enter) * 40}px)` }}>
        <div style={{ fontSize: 84, fontWeight: 700 }}>{title}</div>
        <div style={{ marginTop: 24, fontSize: 38, color: SAGE }}>{sub}</div>
      </div>
    </AbsoluteFill>
  );
}

/* Tela real do sistema, com aproximação lenta até a região que a legenda cita. */
function Screen({ src, caption, focus }: { src: string; caption: string; focus: string }) {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const fade = interpolate(frame, [0, 12, durationInFrames - 12, durationInFrames], [0, 1, 1, 0]);
  const zoom = interpolate(frame, [20, durationInFrames], [1, 1.22], { extrapolateLeft: "clamp" });
  return (
    <AbsoluteFill style={{ background: NAVY, fontFamily: FONT }}>
      <AbsoluteFill style={{ opacity: fade, alignItems: "center", paddingTop: 36 }}>
        <div style={{ width: 920, height: 560, overflow: "hidden", borderRadius: 12 }}>
          <Img src={staticFile(src)} style={{ width: "100%", transform: `scale(${zoom})`, transformOrigin: focus }} />
        </div>
        <div style={{ marginTop: 34, fontSize: 36, color: ICE }}>{caption}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

function SistemaGado() {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={75}>
        <Card title="Sistema-Gado" sub="Rebanho e caixa em Flask e PostgreSQL" />
      </Sequence>
      <Sequence from={75} durationInFrames={120}>
        <Screen src="assets/img/sistema-gado/rebanho.webp" caption="O ganho de peso de cada animal, sem planilha" focus="35% 45%" />
      </Sequence>
      <Sequence from={195} durationInFrames={120}>
        <Screen src="assets/img/sistema-gado/financeiro.webp" caption="Custos, vendas e saldo no mesmo lugar" focus="30% 45%" />
      </Sequence>
      <Sequence from={315} durationInFrames={75}>
        <Card title="O cálculo fica no banco" sub="Ganho médio diário numa view SQL" />
      </Sequence>
    </AbsoluteFill>
  );
}

registerRoot(() => <Composition id="sistema-gado" component={SistemaGado} durationInFrames={390} fps={30} width={1280} height={720} />);
