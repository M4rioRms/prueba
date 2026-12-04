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
import { ClipItem, TIPS, Trans } from "./data";
import { BODY, clamp, DISPLAY, rnd, Sfx, Stamp, StickerView, TransWrap } from "./fx";

const KEY = /^(sleep|water|stress|hands|coffee|meals|breathing|explode|germs|body|healthy|health|tough|nice|wet|fever|sanitizer|panic|laptop|progress|time|trust|walk|stretch|cool|kids)$/i;

type Chunk = { text: string; from: number; to: number };

export const chunkLine = (text: string, from: number, to: number): Chunk[] => {
  const words = text.split(/\s+/).filter(Boolean);
  const groups: string[][] = [];
  let cur: string[] = [];
  for (const w of words) {
    cur.push(w);
    const len = cur.join(" ").length;
    if (cur.length >= 5 || len >= 26 || (/[,.?!—…:]$/.test(w) && cur.length >= 2)) {
      groups.push(cur);
      cur = [];
    }
  }
  if (cur.length) {
    if (cur.length === 1 && groups.length && groups[groups.length - 1].length < 5) groups[groups.length - 1].push(...cur);
    else groups.push(cur);
  }
  const total = groups.reduce((a, g) => a + g.join(" ").length + 4, 0);
  let t = from;
  return groups.map((g) => {
    const d = ((g.join(" ").length + 4) / total) * (to - from);
    const c = { text: g.join(" "), from: t, to: t + d };
    t += d;
    return c;
  });
};

const Word: React.FC<{ w: string }> = ({ w }) => {
  const clean = w.replace(/[^A-Za-z']/g, "");
  const caps = clean.length > 1 && clean === clean.toUpperCase();
  const hot = caps || KEY.test(clean);
  return <span style={{ color: hot ? "#FFD400" : "white" }}>{w} </span>;
};

const Subtitle: React.FC<{ text: string; len: number }> = ({ text, len }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 12, stiffness: 260 } });
  const out = interpolate(f, [len - 3, len], [1, 0.9], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 70 }}>
      <div
        style={{
          fontFamily: BODY,
          fontWeight: 900,
          fontSize: 62,
          lineHeight: 1.15,
          textAlign: "center",
          maxWidth: 1500,
          color: "white",
          WebkitTextStroke: "11px #000",
          paintOrder: "stroke fill",
          textShadow: "0 6px 14px rgba(0,0,0,0.6)",
          transform: `scale(${interpolate(s, [0, 1], [0.7, 1]) * out}) translateY(${interpolate(s, [0, 1], [30, 0])}px)`,
        }}
      >
        {text.split(" ").map((w, i) => (
          <Word key={i} w={w} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

const NameTag: React.FC<{ name: string; role: string; color: string }> = ({ name, role, color }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 14 } });
  const out = interpolate(f, [80, 92], [0, -900], clamp);
  return (
    <div style={{ position: "absolute", left: 70, top: 640, transform: `translateX(${interpolate(s, [0, 1], [-900, 0]) + out}px)` }}>
      <div
        style={{
          fontFamily: DISPLAY,
          fontSize: 84,
          color: "#111",
          background: color,
          padding: "14px 34px 2px",
          borderRadius: "16px 16px 16px 0",
          display: "inline-block",
          transform: "rotate(-3deg)",
          boxShadow: "0 10px 0 rgba(0,0,0,0.35)",
        }}
      >
        {name}
      </div>
      <div
        style={{
          fontFamily: BODY,
          fontWeight: 800,
          fontSize: 34,
          color: "white",
          background: "#111",
          padding: "10px 22px",
          marginTop: 6,
          borderRadius: 10,
          display: "inline-block",
          marginLeft: 10,
        }}
      >
        {role}
      </div>
    </div>
  );
};

const Checklist: React.FC<{ title: string; items: { t: number; text: string }[]; color: string; left?: boolean }> = ({ title, items, color, left }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 15 } });
  return (
    <div
      style={{
        position: "absolute",
        right: left ? undefined : 50,
        left: left ? 50 : undefined,
        top: left ? 120 : 110,
        width: 640,
        background: "rgba(255,255,255,0.96)",
        borderRadius: 26,
        padding: "26px 30px",
        border: "6px solid #111",
        boxShadow: "12px 12px 0 #111",
        transform: `translateX(${interpolate(s, [0, 1], [800, 0])}px) rotate(1.5deg)`,
      }}
    >
      <div style={{ fontFamily: DISPLAY, fontSize: 46, color: "#111", marginBottom: 8, borderBottom: `8px solid ${color}`, display: "inline-block" }}>{title}</div>
      {items.map((it, i) => {
        const p = spring({ frame: f - Math.round(it.t * fps), fps, config: { damping: 12 } });
        if (f < Math.round(it.t * fps)) return null;
        return (
          <div
            key={i}
            style={{
              fontFamily: BODY,
              fontWeight: 800,
              fontSize: 36,
              color: "#111",
              marginTop: 14,
              opacity: p,
              transform: `translateX(${(1 - p) * 60}px)`,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <span
              style={{
                display: "inline-flex",
                width: 42,
                height: 42,
                borderRadius: 21,
                background: "#24C35A",
                color: "white",
                fontSize: 30,
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${p})`,
                flexShrink: 0,
              }}
            >
              ✓
            </span>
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
  const out = interpolate(f, [len - 8, len], [1, 0], clamp);
  const d = "M20 230 C 80 230, 100 30, 150 30 S 200 250, 250 250 S 300 20, 340 30 S 390 270, 440 275 L 520 280";
  return (
    <div
      style={{
        position: "absolute",
        right: 60,
        top: 110,
        width: 600,
        padding: 24,
        background: "rgba(17,17,17,0.88)",
        borderRadius: 24,
        border: "5px solid white",
        opacity: out,
      }}
    >
      <div style={{ fontFamily: DISPLAY, fontSize: 44, color: "#FFD400" }}>⚡ YOUR ENERGY ON SNACKS</div>
      <svg width={540} height={300} viewBox="0 0 540 300">
        <line x1={20} y1={290} x2={530} y2={290} stroke="#666" strokeWidth={4} />
        <path d={d} fill="none" stroke="#FF3D7F" strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      </svg>
      <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 28, color: "white" }}>🍭 spike → 📉 crash → 🍭 spike → 💀</div>
    </div>
  );
};

const Progress: React.FC<{ label: string; len: number }> = ({ label, len }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [5, len - 10], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 2) });
  const s = spring({ frame: f, fps: 30, config: { damping: 14 } });
  return (
    <div style={{ position: "absolute", left: "50%", top: 120, transform: `translateX(-50%) scale(${s})`, width: 820, padding: 24, background: "#111", borderRadius: 20, border: "5px solid white" }}>
      <div style={{ fontFamily: DISPLAY, fontSize: 46, color: "white" }}>{label}</div>
      <div style={{ marginTop: 12, height: 44, borderRadius: 22, background: "#333", overflow: "hidden" }}>
        <div style={{ width: `${p * 100}%`, height: "100%", background: "linear-gradient(90deg,#7CFF4F,#00C2FF)" }} />
      </div>
      <div style={{ fontFamily: BODY, fontWeight: 900, fontSize: 30, color: "#7CFF4F", marginTop: 8 }}>{Math.round(p * 100)}% {p > 0.99 ? "✅ SAVED" : ""}</div>
    </div>
  );
};

const Hud: React.FC<{ section: number; replay?: boolean; bloop?: boolean }> = ({ section, replay, bloop }) => {
  const f = useCurrentFrame();
  const tip = section >= 1 && section <= 4 ? TIPS[section - 1] : null;
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 36,
          fontFamily: DISPLAY,
          fontSize: 30,
          color: "#111",
          background: "#FFD400",
          padding: "10px 18px 2px",
          borderRadius: 12,
          border: "4px solid #111",
          transform: "rotate(-2deg)",
        }}
      >
        📓 ALEX'S SURVIVAL GUIDE · HEALTH
      </div>
      {tip && !replay ? (
        <div
          style={{
            position: "absolute",
            right: 40,
            top: 36,
            fontFamily: BODY,
            fontWeight: 900,
            fontSize: 28,
            color: "white",
            background: tip.color,
            padding: "10px 18px",
            borderRadius: 12,
            border: "4px solid #111",
            opacity: 0.95,
            display: "none",
          }}
        >
          TIP #{tip.n} {tip.emoji}
        </div>
      ) : null}
      {replay ? (
        <>
          <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0 2px, transparent 2px 5px)", pointerEvents: "none" }} />
          <AbsoluteFill style={{ boxShadow: "inset 0 0 260px rgba(0,0,0,0.85)" }} />
          <div style={{ position: "absolute", right: 50, top: 40, fontFamily: DISPLAY, fontSize: 70, color: "white", WebkitTextStroke: "8px #111", paintOrder: "stroke fill" }}>
            <span style={{ color: "#FF2D2D", opacity: Math.floor(f / 10) % 2 ? 1 : 0.2 }}>●</span> INSTANT REPLAY
          </div>
        </>
      ) : null}
      {bloop ? (
        <div style={{ position: "absolute", right: 50, top: 40 }}>
          <Stamp size={70} rot={6} color="#FF3D7F">BLOOPER 🎬</Stamp>
        </div>
      ) : null}
    </>
  );
};

export const ClipView: React.FC<{ it: ClipItem; len: number; outT: Trans }> = ({ it, len, outT }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const speed = it.speed ?? 1;
  const toSeg = (src: number) => (src - it.srcIn) / speed;
  const vidFrames = Math.floor(it.dur * fps) - 2;
  const frozen = f >= vidFrames;

  // punch-in zooms
  let scale = 1;
  let ox = 50, oy = 40;
  for (const z of it.zooms ?? []) {
    if (t >= z.t - 0.01 && t <= z.to + 0.3) {
      const a = spring({ frame: f - Math.round(z.t * fps), fps, config: { damping: 18, stiffness: 160 } });
      const b = interpolate(t, [z.to, z.to + 0.3], [1, 0], clamp);
      scale = 1 + (z.s - 1) * a * b;
      ox = z.ox ?? 50;
      oy = z.oy ?? 40;
    }
  }
  let sx = 0, sy = 0;
  for (const s of it.shakes ?? []) {
    if (t >= s.t && t <= s.to) {
      const a = s.amp ?? 10;
      sx += (rnd(f * 1.7) - 0.5) * 2 * a;
      sy += (rnd(f * 2.3 + 4) - 0.5) * 2 * a;
    }
  }
  if (it.bloop) {
    sx += Math.sin(f / 2) * 3;
  }
  const freezeAmt = frozen ? spring({ frame: f - vidFrames, fps, config: { damping: 20 } }) : 0;
  const tip = it.section >= 1 && it.section <= 4 ? TIPS[it.section - 1] : null;

  return (
    <TransWrap len={len} inT={it.trans} outT={outT}>
      <AbsoluteFill
        style={{
          transform: `translate(${sx}px, ${sy}px) scale(${scale * (1 + freezeAmt * 0.08)})`,
          transformOrigin: `${ox}% ${oy}%`,
          filter: frozen ? `saturate(${1 - freezeAmt * 0.6}) contrast(1.1)` : it.replay ? "saturate(0.75) contrast(1.15)" : undefined,
        }}
      >
        <Freeze frame={vidFrames} active={frozen}>
          <OffthreadVideo src={staticFile(`clips/${it.src}.mp4`)} volume={it.bloop ? 1 : 1} />
        </Freeze>
      </AbsoluteFill>

      {it.redFlash !== undefined ? (
        <AbsoluteFill
          style={{
            backgroundColor: "#ff1e1e",
            mixBlendMode: "screen",
            opacity: interpolate(t, [it.redFlash, it.redFlash + 0.05, it.redFlash + 0.6], [0, 0.7, 0], clamp),
          }}
        />
      ) : null}

      <Hud section={it.section} replay={it.replay} bloop={it.bloop} />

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

      {it.checklist ? <Checklist title={it.checklist.title} items={it.checklist.items} left={it.checklist.left} color={tip?.color ?? "#FFD400"} /> : null}

      {it.nameTag ? (
        <Sequence from={Math.round(it.nameTag.t * fps)} durationInFrames={95} layout="none">
          <NameTag name={it.nameTag.name} role={it.nameTag.role} color={it.nameTag.color} />
        </Sequence>
      ) : null}

      {(it.stickers ?? []).map((s, i) => {
        const L = Math.round((s.dur ?? 2.2) * fps);
        return (
          <Sequence key={i} from={Math.round(s.t * fps)} durationInFrames={L} layout="none">
            <StickerView text={s.text} x={s.x} y={s.y} rot={s.rot} color={s.color} size={s.size} len={L} />
            {s.sfx ? <Sfx at={0} name={s.sfx} vol={0.45} /> : null}
          </Sequence>
        );
      })}

      {it.freezeLabel && it.freezeEnd ? (
        <Sequence from={vidFrames} layout="none">
          <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
            <Stamp size={120} rot={-8}>{it.freezeLabel}</Stamp>
          </AbsoluteFill>
          <Sfx at={0} name="camera" vol={0.5} />
          <Sfx at={2} name="boom" vol={0.45} />
        </Sequence>
      ) : null}

      {(it.lines ?? []).flatMap((l, i) =>
        chunkLine(l[0], toSeg(l[1]), toSeg(l[2])).map((c, j) => {
          const from = Math.max(0, Math.round(c.from * fps));
          const to = Math.min(len, Math.round(c.to * fps) + 4);
          if (to - from < 3) return null;
          return (
            <Sequence key={`${i}-${j}`} from={from} durationInFrames={to - from} layout="none">
              <Subtitle text={c.text} len={to - from} />
            </Sequence>
          );
        }),
      )}

      {(it.sfx ?? []).map((s, i) => (
        <Sfx key={i} at={s.t * fps} name={s.name} vol={s.vol} dur={s.dur} />
      ))}
    </TransWrap>
  );
};
