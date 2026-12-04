import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Freeze,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/fonts";
import { Trans } from "./data";

for (const w of ["600", "700", "800", "900"]) {
  loadFont({ family: "MontV", url: staticFile(`fonts/montserrat-latin-${w}-normal.woff2`), weight: w });
}

export const FONT = "MontV, Montserrat, sans-serif";

/** Classic editor text: white fill, thick black outline, drop shadow (CapCut / Premiere default look). */
export const outline = (size: number, color = "white"): React.CSSProperties => ({
  fontFamily: FONT,
  fontWeight: 800,
  fontSize: size,
  color,
  WebkitTextStroke: `${Math.max(4, size * 0.11)}px black`,
  paintOrder: "stroke fill",
  textShadow: `0 ${Math.max(3, size * 0.05)}px 0 rgba(0,0,0,0.85)`,
  lineHeight: 1.1,
});

/** Darkened freeze-frame of a clip (or plain black). */
export const DimBg: React.FC<{ src?: string; at?: number; dim?: number; blur?: number }> = ({ src, at = 1, dim = 0.4, blur = 6 }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {src ? (
      <AbsoluteFill style={{ filter: `blur(${blur}px) brightness(${dim})`, transform: "scale(1.06)" }}>
        <Freeze frame={Math.round(at * 30)}>
          <OffthreadVideo src={staticFile(`clips/${src}.mp4`)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Freeze>
      </AbsoluteFill>
    ) : null}
  </AbsoluteFill>
);

/** Simple pop-in (scale overshoot), like a keyframed text in a phone editor. */
export const Pop: React.FC<{ at?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ at = 0, children, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: { damping: 11, stiffness: 200 } });
  return <div style={{ transform: `scale(${s})`, opacity: f < at ? 0 : 1, ...style }}>{children}</div>;
};

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const rnd = (seed: number) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

/** Frosted-glass surface. */
export const glass = (strength = 1): React.CSSProperties => ({
  background: `linear-gradient(135deg, rgba(255,255,255,${0.2 * strength}) 0%, rgba(255,255,255,${0.07 * strength}) 100%)`,
  backdropFilter: "blur(26px) saturate(170%)",
  WebkitBackdropFilter: "blur(26px) saturate(170%)",
  border: "1.5px solid rgba(255,255,255,0.32)",
  boxShadow: "0 24px 60px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.45)",
  borderRadius: 30,
});

export const Sfx: React.FC<{ at: number; name: string; vol?: number; dur?: number }> = ({ at, name, vol = 0.6, dur }) => {
  const { fps } = useVideoConfig();
  const from = Math.max(0, Math.round(at));
  const len = dur ? Math.round(dur * fps) : undefined;
  return (
    <Sequence from={from} durationInFrames={len} layout="none">
      <Audio
        src={staticFile(`sfx/${name}.mp3`)}
        volume={(f) => (len ? vol * interpolate(f, [len - 8, len], [1, 0], clamp) : vol)}
      />
    </Sequence>
  );
};

export const TRANS_SFX: Record<Trans, { name: string; vol: number }[]> = {
  whip: [{ name: "whoosh1", vol: 0.5 }],
  zoom: [{ name: "whoosh3", vol: 0.42 }],
  glitch: [{ name: "whoosh2", vol: 0.42 }],
  flash: [{ name: "whoosh2", vol: 0.4 }],
  spin: [{ name: "whoosh2", vol: 0.45 }],
  slide: [{ name: "whoosh1", vol: 0.4 }],
  cut: [],
};

const IN = 10;
const OUT = 7;

/** Modern edit transitions: whip-pan, blur-zoom, light flash, roll, push. */
export const TransWrap: React.FC<{ len: number; inT: Trans; outT: Trans; children: React.ReactNode }> = ({
  len,
  inT,
  outT,
  children,
}) => {
  const f = useCurrentFrame();
  let tx = 0, ty = 0, sc = 1, rot = 0, blur = 0, bright = 1;
  let flash = 0;
  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  if (f < IN) {
    const q = 1 - ease(f / IN);
    switch (inT) {
      case "whip": tx += q * 1920; blur += q * 45; break;
      case "zoom": sc *= 1 + q * 0.5; blur += q * 30; break;
      case "glitch": sc *= 1 - q * 0.08; blur += q * 40; bright += q * 0.6; break; // blur dissolve
      case "spin": rot += -q * 14; sc *= 1 + q * 0.35; blur += q * 30; break;
      case "slide": ty += q * 1080; blur += q * 25; break;
      case "flash": flash = q; break;
    }
  }
  const e = len - f;
  if (e <= OUT) {
    const p = Easing.in(Easing.cubic)(1 - e / OUT);
    switch (outT) {
      case "whip": tx -= p * 1920; blur += p * 45; break;
      case "zoom": sc *= 1 + p * 0.45; blur += p * 28; break;
      case "glitch": sc *= 1 + p * 0.08; blur += p * 40; bright += p * 0.6; break;
      case "spin": rot += p * 14; sc *= 1 + p * 0.35; blur += p * 30; break;
      case "slide": ty -= p * 700; blur += p * 20; break;
      case "flash": bright += p * 1.8; break;
    }
  }
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#000" }}>
      <AbsoluteFill
        style={{
          transform: `translate(${tx}px, ${ty}px) scale(${sc}) rotate(${rot}deg)`,
          filter: blur > 0.2 || bright !== 1 ? `blur(${blur}px) brightness(${bright})` : undefined,
        }}
      >
        {children}
      </AbsoluteFill>
      {flash > 0 ? (
        <AbsoluteFill
          style={{
            background: "white",
            opacity: flash,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};


/** Meme-style caption text placed on the footage. */
export const Callout: React.FC<{ text: string; x: number; y: number; accent?: string; len: number }> = ({ text, x, y, len }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 11, stiffness: 220 } });
  const rot = (rnd(text.length) - 0.5) * 8;
  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-50%, -50%) scale(${s}) rotate(${rot}deg)`,
        opacity: f > len - 3 ? 0 : 1,
        whiteSpace: "nowrap",
        ...outline(64),
      }}
    >
      {text}
    </div>
  );
};

/** Small corner label (replay / blooper / freeze-frame). */
export const Pill: React.FC<{ children: React.ReactNode; accent?: string; size?: number; style?: React.CSSProperties; dot?: boolean }> = ({ children, accent = "#FF3B3B", size = 44, style }) => (
  <div style={{ ...outline(size, accent === "#FF3B3B" ? "white" : "white"), ...style }}>{children}</div>
);

/** Blurred moving video background with soft color orbs (glassmorphism backdrop). */
export const GlassBg: React.FC<{ src?: string; at?: number; tint?: string; tint2?: string }> = ({ src, at = 1, tint = "#5B7CFF", tint2 = "#FF5FA2" }) => {
  const f = useCurrentFrame();
  const orb = (cx: number, cy: number, r: number, c: string, ph: number) => (
    <div
      style={{
        position: "absolute",
        left: cx + Math.sin(f / 50 + ph) * 120 - r,
        top: cy + Math.cos(f / 60 + ph) * 90 - r,
        width: r * 2,
        height: r * 2,
        borderRadius: r,
        background: `radial-gradient(circle, ${c} 0%, transparent 68%)`,
        opacity: 0.75,
      }}
    />
  );
  return (
    <AbsoluteFill style={{ background: "#0b0d17" }}>
      {src ? (
        <AbsoluteFill style={{ filter: "blur(40px) brightness(0.55) saturate(1.3)", transform: `scale(${1.25 + f / 3000})` }}>
          <Freeze frame={Math.round(at * 30)}>
            <OffthreadVideo src={staticFile(`clips/${src}.mp4`)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </Freeze>
        </AbsoluteFill>
      ) : null}
      {orb(380, 300, 520, tint, 0)}
      {orb(1550, 800, 560, tint2, 2)}
      {orb(1300, 150, 380, "#ffffff33", 4)}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.05), rgba(0,0,0,0.35))" }} />
    </AbsoluteFill>
  );
};

/** Text that rises in with a blur, word by word. */
export const Rise: React.FC<{ text: string; at?: number; size: number; weight?: number; color?: string; stagger?: number; style?: React.CSSProperties }> = ({
  text,
  at = 0,
  size,
  weight = 800,
  color = "white",
  stagger = 3,
  style,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ fontFamily: FONT, fontWeight: weight, fontSize: size, color, letterSpacing: -size * 0.025, lineHeight: 1.08, ...style }}>
      {text.split(" ").map((w, i) => {
        const s = spring({ frame: f - at - i * stagger, fps, config: { damping: 22, stiffness: 120 } });
        return (
          <span key={i} style={{ display: "inline-block", opacity: s, transform: `translateY(${(1 - s) * 40}px)`, filter: `blur(${(1 - s) * 12}px)`, marginRight: size * 0.25 }}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

export const FadeUp: React.FC<{ at?: number; children: React.ReactNode; style?: React.CSSProperties; dist?: number }> = ({ at = 0, children, style, dist = 40 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: { damping: 22, stiffness: 120 } });
  return <div style={{ opacity: s, transform: `translateY(${(1 - s) * dist}px)`, filter: `blur(${(1 - s) * 10}px)`, ...style }}>{children}</div>;
};
