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
import { ClipItem, Trans } from "./data";
import { Callout, clamp, outline, Pill, rnd, Sfx, TransWrap } from "./fx";
import SUBS from "./subs.json";

type SubChunk = { text: string; from: number; to: number; words: [string, number, number][] };
const subsFor = (src: string): SubChunk[] => ((SUBS as unknown as Record<string, SubChunk[]>)[src] ?? []);

/** Classic burned-in subtitle: white, black outline, no box. */
const Subtitle: React.FC<{ chunk: SubChunk }> = ({ chunk }) => (
  <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 70 }}>
    <div style={{ ...outline(62), maxWidth: 1600, textAlign: "center" }}>{chunk.text}</div>
  </AbsoluteFill>
);

const NameTag: React.FC<{ name: string; role: string }> = ({ name, role }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 6, 80, 90], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 80, top: 120, opacity: o }}>
      <div style={{ ...outline(76, "#FFE14D") }}>{name}</div>
      <div style={{ ...outline(36), fontWeight: 700, marginTop: 4 }}>{role}</div>
    </div>
  );
};

export const ClipView: React.FC<{ it: ClipItem; len: number; outT: Trans }> = ({ it, len, outT }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const vidFrames = Math.floor(it.dur * fps) - 2;
  const frozen = f >= vidFrames;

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
          filter: frozen ? `saturate(${1 - freezeAmt * 0.6})` : it.replay ? "saturate(0.6) contrast(1.08)" : undefined,
        }}
      >
        <Freeze frame={vidFrames} active={frozen}>
          <OffthreadVideo src={staticFile(`clips/${it.src}.mp4`)} />
        </Freeze>
      </AbsoluteFill>

      {it.redFlash !== undefined ? (
        <AbsoluteFill
          style={{
            background: "radial-gradient(circle, rgba(255,90,90,0.0) 30%, rgba(255,60,60,0.75) 100%)",
            opacity: interpolate(t, [it.redFlash, it.redFlash + 0.06, it.redFlash + 0.8], [0, 1, 0], clamp),
          }}
        />
      ) : null}

      {it.replay ? <Pill style={{ position: "absolute", right: 70, top: 50 }}>REPLAY x{it.speed ?? 0.7}</Pill> : null}
      {it.bloop ? <Pill style={{ position: "absolute", right: 70, top: 50 }}>BLOOPER</Pill> : null}

      {it.nameTag ? (
        <Sequence from={Math.round(it.nameTag.t * fps)} durationInFrames={95} layout="none">
          <NameTag name={it.nameTag.name.charAt(0) + it.nameTag.name.slice(1).toLowerCase()} role={it.nameTag.role} />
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
            <Pill size={84}>{it.freezeLabel.replace(/[^\x20-\x7E]/g, "").trim()}</Pill>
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
            <Subtitle chunk={c} />
          </Sequence>
        );
      })}

      {(it.sfx ?? []).map((s, i) => (
        <Sfx key={i} at={s.t * fps} name={s.name} vol={s.vol} dur={s.dur} />
      ))}
    </TransWrap>
  );
};
