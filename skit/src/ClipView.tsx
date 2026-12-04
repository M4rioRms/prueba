import React from "react";
import {
  AbsoluteFill,
  Freeze,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CheckCircle2 } from "lucide-react";
import { ClipItem, TIPS, Trans } from "./data";
import { Callout, clamp, FONT, glass, Pill, rnd, Sfx, TransWrap } from "./fx";
import SUBS from "./subs.json";

type SubChunk = { text: string; from: number; to: number; words: [string, number, number][] };
const subsFor = (src: string): SubChunk[] => ((SUBS as unknown as Record<string, SubChunk[]>)[src] ?? []);

/** Clean subtitle: whole phrase visible, the word being spoken lights up. */
const Subtitle: React.FC<{ chunk: SubChunk; accent: string }> = ({ chunk, accent }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = chunk.from + f / fps;
  const s = spring({ frame: f, fps, config: { damping: 22, stiffness: 220 } });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 64 }}>
      <div
        style={{
          ...glass(0.9),
          borderRadius: 26,
          padding: "16px 34px 18px",
          maxWidth: 1500,
          textAlign: "center",
          opacity: s,
          transform: `translateY(${(1 - s) * 16}px)`,
          background: "linear-gradient(135deg, rgba(15,18,30,0.42), rgba(15,18,30,0.28))",
        }}
      >
        {chunk.words.map(([w, ws], i) => {
          const active = t >= ws - 0.04;
          return (
            <span
              key={i}
              style={{
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 58,
                letterSpacing: -0.8,
                color: active ? "white" : "rgba(255,255,255,0.45)",
                textShadow: active ? `0 0 24px ${accent}66` : undefined,
                marginRight: 16,
                display: "inline-block",
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const NameTag: React.FC<{ name: string; role: string; color: string }> = ({ name, role, color }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 20, stiffness: 120 } });
  const out = interpolate(f, [80, 94], [1, 0], clamp);
  const o = Math.min(s, out);
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        top: 690,
        ...glass(1),
        borderRadius: 24,
        padding: "20px 30px",
        display: "flex",
        alignItems: "center",
        gap: 22,
        opacity: o,
        transform: `translateX(${(1 - s) * -60}px)`,
        filter: `blur(${(1 - o) * 8}px)`,
      }}
    >
      <div style={{ width: 8, height: 78, borderRadius: 4, background: color, boxShadow: `0 0 20px ${color}` }} />
      <div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 56, color: "white", letterSpacing: -1, lineHeight: 1 }}>{name}</div>
        <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 28, color: "rgba(255,255,255,0.78)", marginTop: 8 }}>{role}</div>
      </div>
    </div>
  );
};

const Checklist: React.FC<{ title: string; items: { t: number; text: string }[]; color: string; left?: boolean }> = ({ title, items, color, left }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 22, stiffness: 110 } });
  return (
    <div
      style={{
        position: "absolute",
        right: left ? undefined : 60,
        left: left ? 60 : undefined,
        top: 120,
        width: 600,
        ...glass(1),
        padding: "28px 32px",
        opacity: s,
        transform: `translateY(${(1 - s) * 30}px)`,
        filter: `blur(${(1 - s) * 10}px)`,
      }}
    >
      <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 24, color, letterSpacing: 3, textTransform: "uppercase" }}>{title}</div>
      {items.map((it, i) => {
        const at = Math.round(it.t * fps);
        if (f < at) return null;
        const p = spring({ frame: f - at, fps, config: { damping: 20, stiffness: 140 } });
        return (
          <div
            key={i}
            style={{
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: 36,
              color: "white",
              marginTop: 18,
              opacity: p,
              transform: `translateY(${(1 - p) * 16}px)`,
              display: "flex",
              alignItems: "center",
              gap: 16,
              letterSpacing: -0.4,
            }}
          >
            <CheckCircle2 size={38} color={color} strokeWidth={2.4} style={{ flexShrink: 0, transform: `scale(${p})` }} />
            {it.text}
          </div>
        );
      })}
    </div>
  );
};

const EnergyGraph: React.FC<{ len: number }> = ({ len }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, len * 0.75], [0, 1], clamp);
  const s = spring({ frame: f, fps: 30, config: { damping: 22 } });
  const out = interpolate(f, [len - 10, len], [1, 0], clamp);
  const d = "M20 230 C 80 230, 100 30, 150 30 S 200 250, 250 250 S 300 20, 340 30 S 390 270, 440 275 L 520 280";
  return (
    <div style={{ position: "absolute", right: 60, top: 120, width: 600, padding: 28, ...glass(1), opacity: Math.min(s, out) }}>
      <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 24, color: "#FF7AA8", letterSpacing: 3 }}>YOUR ENERGY ON SNACKS</div>
      <svg width={540} height={300} viewBox="0 0 540 300">
        <defs>
          <linearGradient id="g" x1="0" x2="1">
            <stop offset="0" stopColor="#FFB86B" />
            <stop offset="1" stopColor="#FF5FA2" />
          </linearGradient>
        </defs>
        <line x1={20} y1={290} x2={530} y2={290} stroke="rgba(255,255,255,0.35)" strokeWidth={2} />
        <path d={d} fill="none" stroke="url(#g)" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      </svg>
      <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 28, color: "rgba(255,255,255,0.85)" }}>Spike → crash → spike → crash</div>
    </div>
  );
};

const Progress: React.FC<{ label: string; len: number }> = ({ label, len }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [5, len - 10], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 2) });
  const s = spring({ frame: f, fps: 30, config: { damping: 22 } });
  return (
    <div style={{ position: "absolute", left: "50%", top: 120, transform: `translateX(-50%) translateY(${(1 - s) * 20}px)`, opacity: s, width: 760, padding: 28, ...glass(1) }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT, fontWeight: 700, fontSize: 34, color: "white" }}>
        <span>{label.replace(/[^A-Za-z .…]/g, "").trim()}</span>
        <span style={{ color: "#8CF5B0" }}>{Math.round(p * 100)}%</span>
      </div>
      <div style={{ marginTop: 16, height: 16, borderRadius: 8, background: "rgba(255,255,255,0.2)", overflow: "hidden" }}>
        <div style={{ width: `${p * 100}%`, height: "100%", borderRadius: 8, background: "linear-gradient(90deg,#8CF5B0,#7CC4FF)", boxShadow: "0 0 20px #8CF5B0" }} />
      </div>
    </div>
  );
};

const Hud: React.FC<{ section: number; replay?: boolean; bloop?: boolean; speed?: number }> = ({ section, replay, bloop, speed }) => {
  const tip = section >= 1 && section <= 4 ? TIPS[section - 1] : null;
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 44,
          top: 40,
          ...glass(0.8),
          borderRadius: 999,
          padding: "12px 24px",
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 24,
          color: "white",
          letterSpacing: 0.5,
          display: "flex",
          gap: 12,
          alignItems: "center",
        }}
      >
        Survival Guide
        <span style={{ opacity: 0.55 }}>·</span>
        <span style={{ opacity: 0.85 }}>Health</span>
        {tip ? (
          <>
            <span style={{ opacity: 0.55 }}>·</span>
            <span style={{ color: tip.color }}>Tip {tip.n}</span>
          </>
        ) : null}
      </div>
      {replay ? (
        <div style={{ position: "absolute", right: 50, top: 36 }}>
          <Pill accent="#FF5A5A">Replay · {speed ?? 0.7}×</Pill>
        </div>
      ) : null}
      {bloop ? (
        <div style={{ position: "absolute", right: 50, top: 36 }}>
          <Pill accent="#FFD166">Blooper</Pill>
        </div>
      ) : null}
    </>
  );
};

export const ClipView: React.FC<{ it: ClipItem; len: number; outT: Trans }> = ({ it, len, outT }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const vidFrames = Math.floor(it.dur * fps) - 2;
  const frozen = f >= vidFrames;
  const tip = it.section >= 1 && it.section <= 4 ? TIPS[it.section - 1] : null;
  const accent = tip?.color ?? "#7CC4FF";

  let scale = 1;
  let ox = 50, oy = 40;
  for (const z of it.zooms ?? []) {
    if (t >= z.t - 0.01 && t <= z.to + 0.4) {
      const a = spring({ frame: f - Math.round(z.t * fps), fps, config: { damping: 26, stiffness: 90 } });
      const b = interpolate(t, [z.to, z.to + 0.4], [1, 0], { ...clamp, easing: (x) => x * x });
      scale = 1 + (z.s - 1) * a * b;
      ox = z.ox ?? 50;
      oy = z.oy ?? 40;
    }
  }
  let sx = 0, sy = 0;
  for (const s of it.shakes ?? []) {
    if (t >= s.t && t <= s.to) {
      const a = (s.amp ?? 10) * interpolate(t, [s.t, s.to], [1, 0.2]);
      sx += (rnd(f * 1.7) - 0.5) * 2 * a;
      sy += (rnd(f * 2.3 + 4) - 0.5) * 2 * a;
    }
  }
  const freezeAmt = frozen ? spring({ frame: f - vidFrames, fps, config: { damping: 24 } }) : 0;

  return (
    <TransWrap len={len} inT={it.trans} outT={outT}>
      <AbsoluteFill
        style={{
          transform: `translate(${sx}px, ${sy}px) scale(${scale * (1 + freezeAmt * 0.05)})`,
          transformOrigin: `${ox}% ${oy}%`,
          filter: frozen ? `saturate(${1 - freezeAmt * 0.5}) brightness(${1 - freezeAmt * 0.15})` : it.replay ? "saturate(0.85) contrast(1.06)" : undefined,
        }}
      >
        <Freeze frame={vidFrames} active={frozen}>
          <OffthreadVideo src={staticFile(`clips/${it.src}.mp4`)} />
        </Freeze>
      </AbsoluteFill>

      {/* soft cinematic vignette */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.38) 100%)", pointerEvents: "none" }} />

      {it.redFlash !== undefined ? (
        <AbsoluteFill
          style={{
            background: "radial-gradient(circle, rgba(255,90,90,0.0) 30%, rgba(255,60,60,0.75) 100%)",
            opacity: interpolate(t, [it.redFlash, it.redFlash + 0.06, it.redFlash + 0.8], [0, 1, 0], clamp),
          }}
        />
      ) : null}

      <Hud section={it.section} replay={it.replay} bloop={it.bloop} speed={it.speed} />

      {it.graph ? (
        <Sequence from={Math.round(it.graph.t * fps)} durationInFrames={Math.round((it.graph.to - it.graph.t) * fps)} layout="none">
          <EnergyGraph len={Math.round((it.graph.to - it.graph.t) * fps)} />
        </Sequence>
      ) : null}

      {it.progress ? (
        <Sequence from={Math.round(it.progress.t * fps)} durationInFrames={Math.round((it.progress.to - it.progress.t) * fps)} layout="none">
          <Progress label={it.progress.label} len={Math.round((it.progress.to - it.progress.t) * fps)} />
        </Sequence>
      ) : null}

      {it.checklist ? <Checklist title={it.checklist.title} items={it.checklist.items} left={it.checklist.left} color={accent} /> : null}

      {it.nameTag ? (
        <Sequence from={Math.round(it.nameTag.t * fps)} durationInFrames={95} layout="none">
          <NameTag name={it.nameTag.name.charAt(0) + it.nameTag.name.slice(1).toLowerCase()} role={it.nameTag.role} color={it.nameTag.color} />
        </Sequence>
      ) : null}

      {(it.stickers ?? []).map((s, i) => {
        const L = Math.round((s.dur ?? 2.4) * fps);
        return (
          <Sequence key={i} from={Math.round(s.t * fps)} durationInFrames={L} layout="none">
            <Callout text={s.text} x={s.x} y={s.y} accent={s.color} len={L} />
            {s.sfx ? <Sfx at={0} name={s.sfx === "pop1" || s.sfx === "pop2" ? "pop2" : s.sfx} vol={0.35} /> : null}
          </Sequence>
        );
      })}

      {it.freezeLabel && it.freezeEnd ? (
        <Sequence from={vidFrames} layout="none">
          <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
            <Pill size={64} accent={accent}>{it.freezeLabel.replace(/[^\x20-\x7E]/g, "").trim()}</Pill>
          </AbsoluteFill>
          <Sfx at={0} name="camera" vol={0.45} />
        </Sequence>
      ) : null}

      {subsFor(it.src).map((c, i) => {
        const from = Math.max(0, Math.round(c.from * fps));
        const to = Math.min(len, Math.round(c.to * fps));
        if (to - from < 3) return null;
        return (
          <Sequence key={i} from={from} durationInFrames={to - from} layout="none">
            <Subtitle chunk={c} accent={accent} />
          </Sequence>
        );
      })}

      {(it.sfx ?? []).map((s, i) => (
        <Sfx key={i} at={s.t * fps} name={s.name} vol={s.vol} dur={s.dur} />
      ))}
    </TransWrap>
  );
};
