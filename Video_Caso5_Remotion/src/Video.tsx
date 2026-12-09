import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";

const C = {
  navy: "#07182D",
  navy2: "#0D2743",
  blue: "#1B6FAE",
  cyan: "#48D5E8",
  pale: "#EAF7FC",
  white: "#FFFFFF",
  muted: "#A9C4D8",
  orange: "#FFB454",
  red: "#F06A67",
  green: "#55D6A1",
};

const narration = [
  "En un centro de datos, durante una jornada de mantenimiento nocturno, un administrador de sistemas realizaba labores de revisión en un gabinete de servidores de cuarenta y dos unidades de rack.",
  "Durante el procedimiento, el trabajador retiró simultáneamente dos bandejas pesadas ubicadas en la parte superior del gabinete.",
  "Sin embargo, existía un riesgo que no había sido controlado: el gabinete no estaba anclado al suelo ni a la pared.",
  "Al retirar las bandejas, el gabinete perdió estabilidad y se inclinó hacia adelante, golpeando la pierna izquierda del trabajador.",
  "Este accidente demuestra la importancia de identificar los peligros antes de realizar cualquier actividad de mantenimiento.",
  "Para prevenir situaciones similares, es necesario asegurar los gabinetes mediante sistemas de anclaje adecuados, distribuir correctamente el peso de los equipos y seguir los procedimientos de seguridad establecidos.",
  "También es fundamental verificar las condiciones del área de trabajo y utilizar métodos seguros para retirar o instalar los componentes.",
  "Recuerda: la prevención de riesgos laborales no es opcional. Un entorno de trabajo seguro protege a las personas y garantiza el buen funcionamiento de los equipos.",
];

const captions = [
  { from: 0, to: 270, text: "CASO 5 · VOLCAMIENTO DE UN GABINETE DE SERVIDORES" },
  { from: 270, to: 540, text: "Durante el mantenimiento nocturno, un administrador revisaba un gabinete de 42U." },
  { from: 540, to: 810, text: "Retiró simultáneamente dos bandejas pesadas de la parte superior." },
  { from: 810, to: 1110, text: "El gabinete no estaba anclado al suelo ni a la pared." },
  { from: 1110, to: 1440, text: "El gabinete perdió estabilidad y se inclinó hacia adelante." },
  { from: 1440, to: 1710, text: "Identificar los peligros antes del mantenimiento es fundamental." },
  { from: 1710, to: 2070, text: "Anclar, distribuir el peso y seguir procedimientos seguros previene accidentes." },
  { from: 2070, to: 2400, text: "Verificar el área y retirar los componentes con métodos seguros." },
  { from: 2400, to: 2700, text: "La prevención protege a las personas y los equipos." },
];

const scenes = [
  { start: 0, duration: 270, title: "Caso 5", subtitle: "Volcamiento de un gabinete de servidores", tag: "SEGURIDAD Y SALUD EN EL TRABAJO", kind: "intro" },
  { start: 270, duration: 270, title: "Mantenimiento nocturno", subtitle: "Un administrador realiza labores de revisión en un gabinete de 42U.", tag: "CONTEXTO", kind: "maintenance" },
  { start: 540, duration: 270, title: "Un peligro no controlado", subtitle: "El gabinete no estaba anclado al suelo ni a la pared.", tag: "IDENTIFICACIÓN DEL RIESGO", kind: "hazard" },
  { start: 810, duration: 330, title: "Pérdida de estabilidad", subtitle: "Al retirar dos bandejas superiores, el gabinete se inclina hacia adelante.", tag: "DESCRIPCIÓN DEL ACCIDENTE", kind: "incident" },
  { start: 1140, duration: 300, title: "¿Qué nos enseña este caso?", subtitle: "Los peligros deben identificarse antes de iniciar el mantenimiento.", tag: "APRENDIZAJE", kind: "consequence" },
  { start: 1440, duration: 630, title: "Medidas de prevención", subtitle: "Controles que ayudan a evitar que vuelva a ocurrir.", tag: "PREVENCIÓN", kind: "prevention" },
  { start: 2070, duration: 630, title: "La seguridad es primero", subtitle: "La prevención comienza antes de realizar cualquier tarea.", tag: "MENSAJE FINAL", kind: "closing" },
];

const sceneText = (kind: string) => {
  switch (kind) {
    case "maintenance": return ["MANTENIMIENTO", "NOCTURNO", "Gabinete de servidores · 42U"];
    case "hazard": return ["GABINETE", "SIN ANCLAJE", "Peligro: pérdida de estabilidad"];
    case "incident": return ["RIESGO", "DE VOLCAMIENTO", "Representación educativa, sin imágenes gráficas"];
    case "consequence": return ["IDENTIFICAR", "ANTES DE ACTUAR", "Reconocer el peligro permite establecer controles."];
    case "prevention": return ["ANCLAR", "DISTRIBUIR EL PESO", "SEGUIR PROCEDIMIENTOS", "VERIFICAR ESTABILIDAD"];
    default: return [];
  }
};

const FadeIn: React.FC<{ children: React.ReactNode; delay?: number }> = ({ children, delay = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, f - delay), fps, config: { damping: 18, stiffness: 90 } });
  return <div style={{ opacity: p, transform: `translateY(${interpolate(p, [0, 1], [34, 0])}px)` }}>{children}</div>;
};

const ServerRack: React.FC<{ tilt?: number; danger?: boolean }> = ({ tilt = 0, danger = false }) => {
  const f = useCurrentFrame();
  const glow = 0.55 + 0.25 * Math.sin(f / 12);
  return (
    <div style={{ width: 340, height: 620, position: "relative", transform: `rotate(${tilt}deg)`, transformOrigin: "50% 90%", filter: danger ? "drop-shadow(0 20px 22px rgba(240,106,103,.24))" : "drop-shadow(0 18px 30px rgba(0,0,0,.4))" }}>
      <div style={{ position: "absolute", inset: "0 18px 0 18px", border: `5px solid ${danger ? C.red : "#7894AA"}`, borderRadius: 18, background: "linear-gradient(90deg,#10253B,#1A3550 50%,#0A1C30)", boxShadow: "inset 0 0 35px #020B16" }} />
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 43, right: 43, top: 28 + i * 69, height: 54, borderRadius: 7, background: "#061321", border: "2px solid #35536D", display: "flex", alignItems: "center", gap: 10, padding: "0 14px" }}>
          <div style={{ width: 14, height: 14, borderRadius: 3, background: i % 2 ? C.cyan : C.green, boxShadow: `0 0 15px ${i % 2 ? C.cyan : C.green}` }} />
          <div style={{ flex: 1, height: 7, borderRadius: 8, background: "#29465F" }} />
          <div style={{ width: 26, height: 7, borderRadius: 8, background: "#45657F" }} />
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: -13, height: 18, background: "#7894AA", borderRadius: 5 }} />
      <div style={{ position: "absolute", top: -14, left: 110, width: 120, height: 12, background: danger ? C.red : "#7894AA", borderRadius: 4, opacity: glow }} />
    </div>
  );
};

const Person: React.FC<{ seated?: boolean }> = () => (
  <div style={{ position: "relative", width: 190, height: 390 }}>
    <div style={{ position: "absolute", top: 8, left: 68, width: 72, height: 78, borderRadius: "48% 48% 44% 44%", background: "#D89A70", border: "5px solid #F3C6A4" }} />
    <div style={{ position: "absolute", top: 76, left: 38, width: 130, height: 168, borderRadius: "35px 35px 18px 18px", background: "#1D6A8F", border: "5px solid #66B7D0" }} />
    <div style={{ position: "absolute", top: 230, left: 47, width: 48, height: 145, borderRadius: 18, background: "#233B55" }} />
    <div style={{ position: "absolute", top: 230, left: 110, width: 48, height: 145, borderRadius: 18, background: "#233B55" }} />
    <div style={{ position: "absolute", top: 358, left: 32, width: 74, height: 24, borderRadius: 14, background: "#101E30" }} />
    <div style={{ position: "absolute", top: 358, left: 105, width: 74, height: 24, borderRadius: 14, background: "#101E30" }} />
  </div>
);

const DataCenter: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#07182D 0%,#0A2945 65%,#071321 100%)" }}>
    <div style={{ position: "absolute", inset: 0, opacity: .18, backgroundImage: "linear-gradient(rgba(72,213,232,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(72,213,232,.2) 1px,transparent 1px)", backgroundSize: "70px 70px", transform: "perspective(600px) rotateX(58deg) scale(1.8)", transformOrigin: "bottom" }} />
    <div style={{ position: "absolute", top: 120, left: 130, right: 130, height: 3, background: `linear-gradient(90deg,transparent,${C.cyan},transparent)`, opacity: .6 }} />
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 220, background: "linear-gradient(180deg,transparent,rgba(1,9,18,.8))" }} />
  </AbsoluteFill>
);

const Caption: React.FC = () => {
  const frame = useCurrentFrame();
  const active = captions.find((c) => frame >= c.from && frame < c.to);
  if (!active) return null;
  return (
    <div style={{ position: "absolute", bottom: 55, left: 180, right: 180, display: "flex", justifyContent: "center" }}>
      <div style={{ maxWidth: 1450, padding: "18px 34px", borderRadius: 14, background: "rgba(2,12,24,.88)", border: "1px solid rgba(72,213,232,.45)", color: "white", fontSize: 29, fontWeight: 600, textAlign: "center", letterSpacing: .2, lineHeight: 1.35 }}>
        {active.text}
      </div>
    </div>
  );
};

const SceneVisual: React.FC<{ kind: string }> = ({ kind }) => {
  const f = useCurrentFrame();
  if (kind === "intro") {
    return <div style={{ position: "absolute", right: 220, top: 190, transform: "scale(.82)" }}><ServerRack /></div>;
  }
  if (kind === "maintenance") {
    return <div style={{ position: "absolute", right: 230, bottom: 140, display: "flex", alignItems: "end", gap: 70 }}><Person /><ServerRack /></div>;
  }
  if (kind === "hazard") {
    return <div style={{ position: "absolute", right: 280, bottom: 150 }}><ServerRack danger /><div style={{ position: "absolute", bottom: -65, left: -70, right: -70, height: 10, borderTop: `4px dashed ${C.red}` }} /><div style={{ position: "absolute", right: -160, top: 60, color: C.red, fontSize: 26, fontWeight: 800 }}>SIN ANCLAJE</div></div>;
  }
  if (kind === "incident") {
    const tilt = interpolate(f, [0, 100, 220, 330], [0, 0, 12, 12], { extrapolateRight: "clamp" });
    return <div style={{ position: "absolute", right: 290, bottom: 145, display: "flex", alignItems: "end", gap: 55 }}><Person /><ServerRack tilt={tilt} danger /></div>;
  }
  if (kind === "consequence") {
    return <div style={{ position: "absolute", right: 280, top: 300, width: 520, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
      {["Identificar peligros","Evaluar riesgos","Reportar incidentes","Aplicar controles"].map((x,i)=><div key={x} style={{ padding: 24, borderRadius: 16, background: "#12314D", border: `1px solid ${C.cyan}`, color: C.white, fontSize: 24, fontWeight: 700, textAlign: "center" }}>{String(i+1).padStart(2,"0")}<br/>{x}</div>)}
    </div>;
  }
  if (kind === "prevention") {
    return <div style={{ position: "absolute", right: 240, top: 220, display: "grid", gap: 20 }}>
      {["Anclar correctamente el gabinete","Distribuir el peso de los equipos","Seguir el procedimiento de mantenimiento","Verificar la estabilidad antes de intervenir"].map((x,i)=><div key={x} style={{ width: 650, padding: "23px 28px", borderRadius: 16, background: "rgba(15,51,73,.96)", border: "1px solid rgba(85,214,161,.7)", display: "flex", alignItems: "center", gap: 22, color: C.white, fontSize: 24, fontWeight: 650 }}><span style={{ width: 44, height: 44, borderRadius: 30, background: C.green, color: C.navy, display: "grid", placeItems: "center", fontWeight: 900 }}>{i+1}</span>{x}</div>)}
    </div>;
  }
  return <div style={{ position: "absolute", right: 260, top: 230, transform: "scale(.72)" }}><ServerRack /></div>;
};

const Scene: React.FC<{ scene: typeof scenes[number] }> = ({ scene }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrance = spring({ frame: f, fps, config: { damping: 20, stiffness: 80 } });
  const pulse = 0.5 + 0.5 * Math.sin(f / 18);
  const items = sceneText(scene.kind);
  return (
    <AbsoluteFill>
      <DataCenter />
      <div style={{ position: "absolute", top: 86, left: 120, display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 12, height: 12, borderRadius: 20, background: C.cyan, boxShadow: `0 0 ${12 + pulse*12}px ${C.cyan}` }} />
        <div style={{ color: C.muted, fontSize: 20, fontWeight: 800, letterSpacing: 4 }}>{scene.tag}</div>
      </div>
      <div style={{ position: "absolute", left: 120, top: 260, width: 760, transform: `translateX(${interpolate(entrance,[0,1],[45,0])}px)`, opacity: entrance }}>
        <div style={{ color: C.white, fontSize: scene.kind === "intro" ? 90 : 68, lineHeight: 1.04, fontWeight: 900, letterSpacing: -2 }}>{scene.title}</div>
        <div style={{ width: 130, height: 7, borderRadius: 10, background: C.cyan, marginTop: 34, marginBottom: 28 }} />
        <div style={{ color: "#C6D9E7", fontSize: 31, lineHeight: 1.45, maxWidth: 730 }}>{scene.subtitle}</div>
        {items.length > 0 && <div style={{ marginTop: 42, display: "grid", gap: 14 }}>
          {items.map((item,i)=><div key={item} style={{ color: i===0 && scene.kind==="hazard" ? C.red : C.cyan, fontSize: scene.kind==="prevention" ? 25 : 28, fontWeight: 850, letterSpacing: 1 }}>{scene.kind==="prevention" ? "✓  " : "›  "}{item}</div>)}
        </div>}
      </div>
      <SceneVisual kind={scene.kind} />
      <div style={{ position: "absolute", top: 82, right: 120, color: "#6F91AA", fontSize: 20, fontWeight: 800, letterSpacing: 3 }}>SOFTSOLUTIONS · SST</div>
      <div style={{ position: "absolute", left: 120, right: 120, bottom: 145, height: 2, background: "rgba(72,213,232,.18)" }} />
    </AbsoluteFill>
  );
};

export const Caso5: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.navy, fontFamily: "Arial, sans-serif" }}>
      {scenes.map((scene, i) => (
        <Sequence key={scene.kind} from={scene.start} durationInFrames={scene.duration}>
          <Scene scene={scene} />
        </Sequence>
      ))}
      <Caption />
      <Audio src={staticFile("audio/narration.mp3")} volume={1} />
      <Audio src={staticFile("audio/music.wav")} volume={0.13} />
      <AbsoluteFill style={{ pointerEvents: "none", border: "1px solid rgba(72,213,232,.15)" }} />
    </AbsoluteFill>
  );
};
