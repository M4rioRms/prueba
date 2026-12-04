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

for (const w of ["500", "600", "700", "800", "900"]) {
  loadFont({ family: "InterV", url: staticFile(`fonts/inter-latin-${w}-normal.woff2`), weight: w });
}

export const FONT = "InterV, Inter, sans-serif";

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
            background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,1) 0%, rgba(255,236,210,0.9) 45%, rgba(255,200,160,0.6) 100%)",
            opacity: flash,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

const nice = (t: string) => (t === t.toUpperCase() && /[A-Z]{3}/.test(t) ? t.toLowerCase().replace(/(^|\s)\S/g, (m) => m.toUpperCase()) : t);

/** Glass callout chip (replaces the comic stickers). */
export const Callout: React.FC<{ text: string; x: number; y: number; accent?: string; len: number }> = ({ text, x, y, accent = "#7CC4FF", len }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 20, stiffness: 140 } });
  const out = interpolate(f, [len - 8, len], [1, 0], clamp);
  const o = Math.min(s, out);
  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-50%, -50%) translateY(${(1 - s) * 30}px) scale(${0.92 + 0.08 * s})`,
        opacity: o,
        filter: `blur(${(1 - o) * 10}px)`,
        ...glass(1),
        borderRadius: 999,
        padding: "18px 34px 18px 26px",
        display: "flex",
        alignItems: "center",
        gap: 16,
        whiteSpace: "nowrap",
      }}
    >
      <div style={{ width: 16, height: 16, borderRadius: 8, background: accent, boxShadow: `0 0 18px ${accent}` }} />
      <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 44, color: "white", letterSpacing: -0.5 }}>{nice(text)}</div>
    </div>
  );
};

/** Pill label (replay / blooper / freeze-frame). */
export const Pill: React.FC<{ children: React.ReactNode; accent?: string; size?: number; style?: React.CSSProperties; dot?: boolean }> = ({
  children,
  accent = "#FF5A5A",
  size = 40,
  style,
  dot = true,
}) => {
  const f = useCurrentFrame();
  const s = spring({ frame: f, fps: 30, config: { damping: 20 } });
  return (
    <div
      style={{
        ...glass(1),
        borderRadius: 999,
        padding: "16px 32px",
        display: "inline-flex",
        alignItems: "center",
        gap: 16,
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: size,
        color: "white",
        letterSpacing: -0.5,
        opacity: s,
        transform: `translateY(${(1 - s) * -20}px)`,
        ...style,
      }}
    >
      {dot ? <div style={{ width: size * 0.4, height: size * 0.4, borderRadius: 99, background: accent, boxShadow: `0 0 16px ${accent}` }} /> : null}
      {children}
    </div>
  );
};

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
