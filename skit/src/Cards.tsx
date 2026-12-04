import React from "react";
import { AbsoluteFill, Freeze, interpolate, OffthreadVideo, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CardItem, TIPS, Trans } from "./data";
import { clamp, DimBg, FONT, outline, Pop, Sfx, TransWrap } from "./fx";

// Plain, hand-made look: footage behind, white outlined text, simple pops. No panels, no icons.

const TIP_BG: [string, number][] = [
  ["t1_wake_a", 3],
  ["t2_alex", 3],
  ["t3_fer", 2],
  ["t4_a", 3],
];

const Still: React.FC<{ src: string; at: number; style?: React.CSSProperties }> = ({ src, at, style }) => (
  <div style={{ overflow: "hidden", position: "relative", ...style }}>
    <Freeze frame={Math.round(at * 30)}>
      <OffthreadVideo src={staticFile(`clips/${src}.mp4`)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </Freeze>
  </div>
);

const Center: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", ...style }}>{children}</AbsoluteFill>
);

// ───────────────── TITLE ─────────────────
const Title: React.FC = () => (
  <AbsoluteFill>
    <DimBg src="intro" at={14} dim={0.45} blur={3} />
    <Center>
      <Pop at={2}>
        <div style={{ ...outline(70, "#FFE14D") }}>Alex's</div>
      </Pop>
      <Pop at={8}>
        <div style={{ ...outline(150), fontWeight: 900, letterSpacing: -2 }}>DECLASSIFIED</div>
      </Pop>
      <Pop at={16}>
        <div style={{ ...outline(66) }}>University Survival Guide</div>
      </Pop>
      <Pop at={34} style={{ marginTop: 30 }}>
        <div style={{ ...outline(80, "#5CFF8A"), fontWeight: 900 }}>HEALTH EDITION</div>
      </Pop>
    </Center>
    <Sfx at={0} name="music_intro" vol={0.75} />
    <Sfx at={2} name="pop2" vol={0.4} />
    <Sfx at={8} name="whoosh3" vol={0.4} />
    <Sfx at={34} name="boom_soft" vol={0.45} />
    <Sfx at={138} name="riser" vol={0.4} />
  </AbsoluteFill>
);

// ───────────────── STARRING ─────────────────
const CAST = [
  { name: "Alex", role: "the guide", src: "intro", at: 4.6 },
  { name: "Alan", role: "Mr. Practical", src: "t2_alan", at: 1.2 },
  { name: "Gael", role: "professional napper", src: "t1_gael", at: 0.5 },
];
const Starring: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#111" }}>
      <AbsoluteFill style={{ flexDirection: "row" }}>
        {CAST.map((c, i) => {
          const at = 6 + i * 24;
          const x = interpolate(f, [at, at + 8], [100, 0], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) });
          return (
            <div key={c.name} style={{ flex: 1, position: "relative", overflow: "hidden", borderLeft: i ? "6px solid #111" : undefined }}>
              <div style={{ position: "absolute", inset: 0, transform: `translateY(${x}%)` }}>
                <Still src={c.src} at={c.at} style={{ width: "100%", height: "100%" }} />
                <div style={{ position: "absolute", left: 0, right: 0, bottom: 100, textAlign: "center" }}>
                  <div style={{ ...outline(92, "#FFE14D"), fontWeight: 900 }}>{c.name}</div>
                  <div style={{ ...outline(38), fontWeight: 700 }}>{c.role}</div>
                </div>
              </div>
              <Sfx at={at} name="whoosh1" vol={0.35} />
            </div>
          );
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 14, opacity: interpolate(f, [100, 108], [0, 1], clamp) }}>
        <div style={{ ...outline(30), fontWeight: 700 }}>extras: Nicole · Mafer · Fer</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ───────────────── TABLE OF CONTENTS ─────────────────
const Toc: React.FC = () => (
  <AbsoluteFill>
    <DimBg src="t1_alan" at={6} dim={0.35} />
    <AbsoluteFill style={{ justifyContent: "center", paddingLeft: 200 }}>
      <Pop at={0} style={{ transformOrigin: "left center" }}>
        <div style={{ ...outline(84, "#FFE14D"), fontWeight: 900 }}>Today we cover:</div>
      </Pop>
      {TIPS.map((t, i) => (
        <Pop key={i} at={14 + i * 12} style={{ transformOrigin: "left center", marginTop: 22 }}>
          <div style={{ ...outline(66) }}>
            {t.n}. {t.sub}
          </div>
          <Sfx at={0} name="pop2" vol={0.3} />
        </Pop>
      ))}
    </AbsoluteFill>
  </AbsoluteFill>
);

// ───────────────── TIP TITLE ─────────────────
const titleCase = (t: string) =>
  t
    .toLowerCase()
    .split(" ")
    .map((w, i) => (i > 0 && ["on", "the", "of", "from", "and", "a", "to"].includes(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");

const Tip: React.FC<{ tip: number }> = ({ tip }) => {
  const t = TIPS[tip];
  const [bg, at] = TIP_BG[tip];
  return (
    <AbsoluteFill>
      <DimBg src={bg} at={at} dim={0.35} />
      <Center style={{ padding: "0 160px" }}>
        <Pop at={0}>
          <div style={{ ...outline(110, "#FFE14D"), fontWeight: 900 }}>TIP #{t.n}</div>
        </Pop>
        <Pop at={10} style={{ marginTop: 10 }}>
          <div style={{ ...outline(84) }}>{titleCase(t.title)}</div>
        </Pop>
      </Center>
      <Sfx at={0} name="ding_soft" vol={0.3} />
      <Sfx at={10} name="whoosh2_short" vol={0.25} />
    </AbsoluteFill>
  );
};

// ───────────────── RECAP ─────────────────
const Recap: React.FC<{ tip: number; items: string[] }> = ({ tip, items }) => {
  const t = TIPS[tip];
  const [bg, at0] = TIP_BG[tip];
  return (
    <AbsoluteFill>
      <DimBg src={bg} at={at0 + 2} dim={0.3} />
      <AbsoluteFill style={{ justifyContent: "center", paddingLeft: 200 }}>
        <Pop at={0} style={{ transformOrigin: "left center" }}>
          <div style={{ ...outline(80, "#FFE14D"), fontWeight: 900 }}>Tip #{t.n} in short:</div>
        </Pop>
        {items.map((it, i) => (
          <Pop key={i} at={16 + i * 22} style={{ transformOrigin: "left center", marginTop: 20 }}>
            <div style={{ ...outline(60) }}>
              <span style={{ color: "#5CFF8A" }}>✓</span> {it}
            </div>
            <Sfx at={0} name="pop2" vol={0.3} />
          </Pop>
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ───────────────── FUN FACT ─────────────────
const Fact: React.FC<{ tip: number; text: string }> = ({ tip, text }) => {
  const [bg, at0] = TIP_BG[tip];
  return (
    <AbsoluteFill>
      <DimBg src={bg} at={at0 + 4} dim={0.3} />
      <Center style={{ padding: "0 180px" }}>
        <Pop at={0}>
          <div style={{ ...outline(84, "#FFE14D"), fontWeight: 900 }}>Fun fact:</div>
        </Pop>
        <Pop at={10} style={{ marginTop: 24 }}>
          <div style={{ ...outline(62), lineHeight: 1.25 }}>{text}</div>
        </Pop>
      </Center>
      <Sfx at={0} name="ding_soft" vol={0.3} />
    </AbsoluteFill>
  );
};

// ───────────────── QUIZ ─────────────────
const QuizIntro: React.FC = () => (
  <AbsoluteFill>
    <DimBg src="out_a" at={3} dim={0.35} />
    <Center>
      <Pop at={0}>
        <div style={{ ...outline(200, "#FFE14D"), fontWeight: 900 }}>POP QUIZ!</div>
      </Pop>
      <Pop at={14}>
        <div style={{ ...outline(60) }}>were you paying attention?</div>
      </Pop>
    </Center>
    <Sfx at={0} name="boom_soft" vol={0.45} />
    <Sfx at={14} name="boing" vol={0.35} />
  </AbsoluteFill>
);

const Quiz: React.FC<{ q: string; a: string[]; ok: number; note?: string }> = ({ q, a, ok, note }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const reveal = 150;
  const cd = Math.max(1, 3 - Math.floor((f - 60) / 30));
  return (
    <AbsoluteFill>
      <DimBg src="out_a" at={8} dim={0.25} blur={10} />
      <AbsoluteFill style={{ justifyContent: "center", paddingLeft: 200, paddingRight: 200 }}>
        <Pop at={0} style={{ transformOrigin: "left center" }}>
          <div style={{ ...outline(76) }}>{q}</div>
        </Pop>
        <div style={{ marginTop: 36 }}>
          {a.map((x, i) => {
            const shown = f >= reveal;
            const good = i === ok;
            const pulse = shown && good ? 1 + 0.08 * spring({ frame: f - reveal, fps, config: { damping: 8 } }) : 1;
            return (
              <Pop key={i} at={10 + i * 6} style={{ transformOrigin: "left center", marginTop: 16 }}>
                <div
                  style={{
                    ...outline(62, shown ? (good ? "#5CFF8A" : "#9a9a9a") : "white"),
                    transform: `scale(${pulse})`,
                    transformOrigin: "left center",
                    textDecoration: shown && !good ? "line-through" : undefined,
                  }}
                >
                  {"ABC"[i]}) {x}
                </div>
              </Pop>
            );
          })}
        </div>
        <div style={{ height: 110, marginTop: 30 }}>
          {f >= 60 && f < reveal ? <div style={{ ...outline(96, "#FFE14D"), fontWeight: 900 }}>{cd}...</div> : null}
          {f >= reveal && note ? <div style={{ ...outline(52) }}>{note}</div> : null}
        </div>
      </AbsoluteFill>
      <Sfx at={0} name="whoosh1" vol={0.35} />
      <Sfx at={60} name="tick" vol={0.3} dur={3} />
      <Sfx at={reveal} name="ding_soft" vol={0.5} />
    </AbsoluteFill>
  );
};

// ───────────────── BOX BREATHING ─────────────────
const PHASES = ["Breathe in", "Hold", "Breathe out", "Hold"];
const Breathing: React.FC<{ bg: string; bgAt: number }> = ({ bg, bgAt }) => {
  const f = useCurrentFrame();
  const intro = 60;
  const t = Math.max(0, (f - intro) / 30);
  const ph = Math.min(3, Math.floor(t / 4));
  const within = t - ph * 4;
  const count = Math.min(4, Math.floor(within) + 1);
  const side = 440;
  const prog = Math.min(1, within / 4);
  const pts = [
    [0, side, 0, 0],
    [0, 0, side, 0],
    [side, 0, side, side],
    [side, side, 0, side],
  ][ph];
  const dx = pts[0] + (pts[2] - pts[0]) * prog;
  const dy = pts[1] + (pts[3] - pts[1]) * prog;
  return (
    <AbsoluteFill>
      <DimBg src={bg} at={bgAt} dim={0.35} />
      {f < intro ? (
        <Center>
          <Pop at={0}>
            <div style={{ ...outline(110, "#FFE14D"), fontWeight: 900 }}>Let's try it!</div>
          </Pop>
          <Pop at={12}>
            <div style={{ ...outline(62) }}>Box breathing, one round</div>
          </Pop>
        </Center>
      ) : (
        <Center style={{ flexDirection: "row", gap: 140 }}>
          <div style={{ position: "relative", width: side, height: side, border: "10px solid white", boxShadow: "0 0 0 4px black, inset 0 0 0 4px black" }}>
            <div style={{ position: "absolute", left: dx - 35, top: dy - 35, width: 60, height: 60, borderRadius: 30, background: "#FFE14D", border: "5px solid black" }} />
          </div>
          <div style={{ width: 640, textAlign: "left" }}>
            <div style={{ ...outline(110), fontWeight: 900 }}>{PHASES[ph]}</div>
            <div style={{ ...outline(200, "#FFE14D"), fontWeight: 900 }}>{count}</div>
          </div>
        </Center>
      )}
      {[0, 1, 2, 3].map((i) => (
        <Sfx key={i} at={intro + i * 120} name="ding_soft" vol={0.2} />
      ))}
      <Sfx at={intro} name="breath" vol={0.3} dur={16} />
    </AbsoluteFill>
  );
};

// ───────────────── END / BLOOPERS / CREDITS ─────────────────
const End: React.FC = () => (
  <AbsoluteFill>
    <DimBg src="out_five" at={2} dim={0.4} blur={3} />
    <Center>
      <Pop at={0}>
        <div style={{ ...outline(120, "#FFE14D"), fontWeight: 900 }}>Thanks for watching!</div>
      </Pop>
      <Pop at={14}>
        <div style={{ ...outline(70) }}>Stay healthy, stay sane.</div>
      </Pop>
    </Center>
    <Sfx at={0} name="pop2" vol={0.4} />
  </AbsoluteFill>
);

const Bloopers: React.FC = () => (
  <AbsoluteFill>
    <DimBg src="bl_1" at={1} dim={0.35} />
    <Center>
      <Pop at={0}>
        <div style={{ ...outline(200, "#FF5A5A"), fontWeight: 900 }}>BLOOPERS</div>
      </Pop>
    </Center>
    <Sfx at={0} name="scratch" vol={0.45} />
    <Sfx at={4} name="crowd_laugh" vol={0.35} dur={2.5} />
  </AbsoluteFill>
);

const CREDITS: string[] = ["Edited by", "Mario", "Starring", "Alex", "Alan", "Gael", "Extras", "Nicole", "Mafer", "Fer", "Music & sounds", "Epidemic Sound", "English Final Project", "2026"];
const HEAD = new Set(["Edited by", "Starring", "Extras", "Music & sounds", "English Final Project"]);
const Credits: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [0, 270], [1080, -1300]);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ alignItems: "center", transform: `translateY(${y}px)` }}>
        {CREDITS.map((a, i) =>
          HEAD.has(a) ? (
            <div key={i} style={{ fontFamily: FONT, fontWeight: 700, fontSize: 40, color: "#FFE14D", marginTop: i ? 80 : 0 }}>
              {a}
            </div>
          ) : (
            <div key={i} style={{ fontFamily: FONT, fontWeight: 800, fontSize: 62, color: "white", marginTop: 10 }}>
              {a}
            </div>
          ),
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const CardView: React.FC<{ it: CardItem; len: number; outT: Trans }> = ({ it, len, outT }) => {
  const d = (it.data ?? {}) as Record<string, never>;
  let body: React.ReactNode = null;
  switch (it.type) {
    case "title": body = <Title />; break;
    case "starring": body = <Starring />; break;
    case "toc": body = <Toc />; break;
    case "tip": body = <Tip tip={d.tip} />; break;
    case "recap": body = <Recap tip={d.tip} items={d.items} />; break;
    case "fact": body = <Fact tip={d.tip} text={d.text} />; break;
    case "quizIntro": body = <QuizIntro />; break;
    case "quiz": body = <Quiz q={d.q} a={d.a} ok={d.ok} note={d.note} />; break;
    case "breathing": body = <Breathing bg={it.bg ?? "t3_gael"} bgAt={it.bgAt ?? 0} />; break;
    case "end": body = <End />; break;
    case "bloopers": body = <Bloopers />; break;
    case "credits": body = <Credits />; break;
  }
  return (
    <TransWrap len={len} inT={it.trans} outT={outT}>
      {body}
    </TransWrap>
  );
};
