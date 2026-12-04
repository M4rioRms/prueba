import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/fonts";
import { Trans } from "./data";

loadFont({ family: "Luckiest", url: staticFile("fonts/luckiest-guy-latin-400-normal.woff2") });
loadFont({ family: "Mont", url: staticFile("fonts/montserrat-latin-800-normal.woff2"), weight: "800" });
loadFont({ family: "Mont", url: staticFile("fonts/montserrat-latin-900-normal.woff2"), weight: "900" });
loadFont({ family: "Marker", url: staticFile("fonts/permanent-marker-latin-400-normal.woff2") });

export const EMOJI = '"Noto Color Emoji"';
export const DISPLAY = `Luckiest, ${EMOJI}, sans-serif`;
export const BODY = `Mont, ${EMOJI}, sans-serif`;
export const MARKER = `Marker, ${EMOJI}, cursive`;

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// deterministic pseudo random
export const rnd = (seed: number) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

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
  whip: [{ name: "whoosh1", vol: 0.55 }],
  zoom: [{ name: "whoosh3", vol: 0.5 }],
  glitch: [{ name: "glitch", vol: 0.45 }],
  flash: [{ name: "whoosh2", vol: 0.45 }, { name: "camera", vol: 0.4 }],
  spin: [{ name: "whoosh2", vol: 0.5 }],
  slide: [{ name: "swipe_page", vol: 0.55 }, { name: "whoosh1", vol: 0.3 }],
  cut: [],
};

const IN = 9;
const OUT = 6;

/** Entrance / exit transition wrapper (modern "edit" transitions, not slideshow ones). */
export const TransWrap: React.FC<{
  len: number;
  inT: Trans;
  outT: Trans;
  children: React.ReactNode;
}> = ({ len, inT, outT, children }) => {
  const f = useCurrentFrame();
  let tx = 0, ty = 0, sc = 1, rot = 0, blur = 0, hue = 0, bright = 1;
  let flash = 0;
  let glitch = 0;
  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  if (f < IN) {
    const p = ease(f / IN);
    const q = 1 - p;
    switch (inT) {
      case "whip": tx += q * 1920; blur += q * 40; break;
      case "zoom": sc *= 1 + q * 0.7; blur += q * 30; break;
      case "spin": rot += -q * 25; sc *= 1 + q * 0.5; blur += q * 25; break;
      case "slide": ty += q * 1080; blur += q * 20; break;
      case "glitch": glitch = q; break;
      case "flash": flash = q; break;
    }
  }
  const e = len - f;
  if (e <= OUT) {
    const p = Easing.in(Easing.cubic)(1 - e / OUT);
    switch (outT) {
      case "whip": tx -= p * 1920; blur += p * 40; break;
      case "zoom": sc *= 1 + p * 0.6; blur += p * 25; break;
      case "spin": rot += p * 25; sc *= 1 + p * 0.5; blur += p * 25; break;
      case "slide": ty -= p * 600; blur += p * 15; break;
      case "glitch": glitch = Math.max(glitch, p); break;
      case "flash": bright += p * 2; break;
    }
  }
  if (glitch > 0) {
    tx += (rnd(f * 3.1) - 0.5) * 120 * glitch;
    ty += (rnd(f * 7.7) - 0.5) * 30 * glitch;
    hue = (rnd(f) - 0.5) * 180 * glitch;
  }
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#000" }}>
      <AbsoluteFill
        style={{
          transform: `translate(${tx}px, ${ty}px) scale(${sc}) rotate(${rot}deg)`,
          filter: `blur(${blur}px) hue-rotate(${hue}deg) brightness(${bright})`,
        }}
      >
        {children}
      </AbsoluteFill>
      {glitch > 0 ? <GlitchBars amount={glitch} /> : null}
      {flash > 0 ? <AbsoluteFill style={{ backgroundColor: "white", opacity: flash }} /> : null}
    </AbsoluteFill>
  );
};

export const GlitchBars: React.FC<{ amount: number }> = ({ amount }) => {
  const f = useCurrentFrame();
  const bars = Array.from({ length: 7 }, (_, i) => {
    const y = rnd(f * 13 + i) * 100;
    const h = 2 + rnd(f * 5 + i * 3) * 9;
    const colors = ["#ff004c", "#00e5ff", "#ffffff", "#7CFF4F"];
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: `${(rnd(i * 9 + f) - 0.5) * 30}%`,
          top: `${y}%`,
          width: "100%",
          height: `${h}%`,
          backgroundColor: colors[i % colors.length],
          mixBlendMode: "difference",
          opacity: 0.7 * amount,
        }}
      />
    );
  });
  return <AbsoluteFill style={{ pointerEvents: "none" }}>{bars}</AbsoluteFill>;
};

/** Sticker pop (meme-edit style text / emoji). */
export const StickerView: React.FC<{
  text: string;
  x: number;
  y: number;
  rot?: number;
  color?: string;
  size?: number;
  len: number;
}> = ({ text, x, y, rot = 0, color, size, len }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 9, stiffness: 180 } });
  const out = interpolate(f, [len - 6, len], [1, 0], clamp);
  const wob = Math.sin(f / 6) * 2;
  const emojiOnly = !color;
  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-50%, -50%) scale(${s * out}) rotate(${rot + wob}deg)`,
        fontFamily: DISPLAY,
        fontSize: size ?? 64,
        lineHeight: 1,
        whiteSpace: "nowrap",
        color: "white",
        padding: emojiOnly ? 0 : "18px 30px 10px",
        backgroundColor: color,
        borderRadius: 22,
        border: emojiOnly ? undefined : "6px solid white",
        boxShadow: emojiOnly ? undefined : "0 12px 0 rgba(0,0,0,0.35), 0 0 40px rgba(0,0,0,0.25)",
        textShadow: emojiOnly ? "0 10px 20px rgba(0,0,0,0.4)" : "0 4px 0 rgba(0,0,0,0.35)",
        letterSpacing: 1,
      }}
    >
      {text}
    </div>
  );
};

/** Animated background used by cards. */
export const PopBg: React.FC<{ color: string; color2?: string; rays?: boolean }> = ({ color, color2 = "#111", rays = true }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, ${color} 0%, ${color2} 95%)`, overflow: "hidden" }}>
      {rays ? (
        <AbsoluteFill
          style={{
            width: 3200,
            height: 3200,
            left: -640,
            top: -1060,
            background: `repeating-conic-gradient(from ${f * 0.6}deg, rgba(255,255,255,0.09) 0deg 10deg, transparent 10deg 20deg)`,
          }}
        />
      ) : null}
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(0,0,0,0.18) 2px, transparent 2.5px)",
          backgroundSize: "22px 22px",
          backgroundPosition: `${f}px ${f / 2}px`,
          opacity: 0.6,
        }}
      />
    </AbsoluteFill>
  );
};

export const Stamp: React.FC<{
  children: React.ReactNode;
  at?: number;
  rot?: number;
  color?: string;
  size?: number;
  style?: React.CSSProperties;
}> = ({ children, at = 0, rot = -6, color = "#FF3D3D", size = 90, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: { damping: 11, stiffness: 220 } });
  const sc = interpolate(s, [0, 1], [3, 1]);
  return (
    <div
      style={{
        fontFamily: DISPLAY,
        fontSize: size,
        color,
        border: `10px solid ${color}`,
        borderRadius: 18,
        padding: "16px 36px 4px",
        transform: `scale(${sc}) rotate(${rot}deg)`,
        opacity: f < at ? 0 : s,
        background: "rgba(255,255,255,0.92)",
        boxShadow: "0 14px 0 rgba(0,0,0,0.3)",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Big outlined display text. */
export const Outline: React.FC<{ children: React.ReactNode; size: number; color?: string; stroke?: number; style?: React.CSSProperties }> = ({
  children,
  size,
  color = "white",
  stroke = 14,
  style,
}) => (
  <div
    style={{
      fontFamily: DISPLAY,
      fontSize: size,
      color,
      WebkitTextStroke: `${stroke}px #111`,
      paintOrder: "stroke fill",
      lineHeight: 1.0,
      textShadow: "0 12px 0 rgba(0,0,0,0.35)",
      ...style,
    }}
  >
    {children}
  </div>
);
