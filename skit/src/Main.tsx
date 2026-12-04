import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile } from "remotion";
import { CardView } from "./Cards";
import { ClipView } from "./ClipView";
import { Item, TIMELINE, TOTAL } from "./data";
import { clamp, Sfx, TRANS_SFX } from "./fx";

const musicKey = (it: Item): string | null => {
  if (it.kind === "card") {
    if (it.type === "title") return null;
    if (it.type === "starring" || it.type === "toc") return "stinger";
    if (it.type === "quizIntro" || it.type === "quiz") return "music_alt";
    if (it.type === "breathing") return "music_lofi";
  }
  switch (it.section) {
    case 0: return "music_main";
    case 1: return "music_main";
    case 2: return "music_chill";
    case 3: return "music_lofi";
    case 4: return "music_main";
    default: return "music_outro";
  }
};

// per-frame target volume (ducked under dialogue, louder on cards)
const VOL = (() => {
  const v = new Float32Array(TOTAL);
  for (const { it, from, len } of TIMELINE) {
    let base = it.kind === "clip" ? it.music ?? 0.08 : 0.3;
    if (it.kind === "card" && it.type === "breathing") base = 0.5;
    if (it.kind === "card" && (it.type === "fact" || it.type === "recap")) base = 0.22;
    for (let i = 0; i < len; i++) v[from + i] = base;
  }
  // smooth (10-frame moving average) so ducking glides
  const out = new Float32Array(TOTAL);
  let acc = 0;
  const W = 10;
  for (let i = 0; i < TOTAL; i++) {
    acc += v[i];
    if (i >= W) acc -= v[i - W];
    out[i] = acc / Math.min(i + 1, W);
  }
  return out;
})();

const SPANS = (() => {
  const spans: { key: string; from: number; len: number }[] = [];
  for (const { it, from, len } of TIMELINE) {
    const k = musicKey(it);
    const last = spans[spans.length - 1];
    if (k && last && last.key === k && last.from + last.len === from) last.len += len;
    else if (k) spans.push({ key: k, from, len });
  }
  return spans;
})();

const START: Record<string, number> = { music_main: 0, music_chill: 0, music_lofi: 0, music_outro: 0, stinger: 0, music_alt: 0 };

export const Main: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {TIMELINE.map(({ it, from, len }, i) => {
        const next = TIMELINE[i + 1];
        const outT = next ? next.it.trans : "cut";
        return (
          <Sequence key={i} from={from} durationInFrames={len} premountFor={45}>
            {it.kind === "clip" ? <ClipView it={it} len={len} outT={outT} /> : <CardView it={it} len={len} outT={outT} />}
          </Sequence>
        );
      })}

      {/* transition sound design */}
      {TIMELINE.map(({ it, from }, i) =>
        i === 0
          ? null
          : TRANS_SFX[it.trans].map((s, j) => <Sfx key={`${i}-${j}`} at={Math.max(0, from - 5)} name={s.name} vol={s.vol} />),
      )}

      {/* music beds with ducking */}
      {SPANS.map((s, i) => (
        <Sequence key={i} from={s.from} durationInFrames={s.len} layout="none">
          <Audio
            src={staticFile(`sfx/${s.key}.mp3`)}
            loop
            trimBefore={Math.round((START[s.key] ?? 0) * 30)}
            volume={(f) => {
              const g = s.from + f;
              const fade = interpolate(f, [0, 12, s.len - 12, s.len], [0, 1, 1, 0], clamp);
              return (VOL[Math.min(g, TOTAL - 1)] ?? 0.1) * fade;
            }}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
