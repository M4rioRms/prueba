import React from "react";
import {
  AbsoluteFill,
  Freeze,
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CardItem, TIPS, Trans } from "./data";
import { BODY, clamp, DISPLAY, MARKER, Outline, PopBg, Sfx, Stamp, TransWrap } from "./fx";

const useS = (at: number, cfg = { damping: 12, stiffness: 180 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - at, fps, config: cfg });
};

const Slam: React.FC<{ at: number; children: React.ReactNode; rot?: number; style?: React.CSSProperties }> = ({ at, children, rot = 0, style }) => {
  const f = useCurrentFrame();
  const s = useS(at, { damping: 10, stiffness: 200 });
  return (
    <div style={{ transform: `scale(${interpolate(s, [0, 1], [2.6, 1])}) rotate(${rot}deg)`, opacity: f < at ? 0 : Math.min(1, s * 1.5), ...style }}>
      {children}
    </div>
  );
};

const Still: React.FC<{ src: string; at: number; style?: React.CSSProperties }> = ({ src, at, style }) => (
  <div style={{ overflow: "hidden", position: "relative", ...style }}>
    <Freeze frame={Math.round(at * 30)}>
      <OffthreadVideo src={staticFile(`clips/${src}.mp4`)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </Freeze>
  </div>
);

// ───────────────── TITLE ─────────────────
const Title: React.FC = () => {
  const f = useCurrentFrame();
  const float = Math.sin(f / 12) * 8;
  return (
    <AbsoluteFill>
      <PopBg color="#2B2D9B" color2="#0B0B2A" />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", transform: `translateY(${float}px)` }}>
        <Slam at={2} rot={-4}>
          <div style={{ fontFamily: MARKER, fontSize: 96, color: "#FFD400", textShadow: "0 8px 0 #000" }}>Alex's</div>
        </Slam>
        <Slam at={10}>
          <Outline size={190} color="#FF3D7F" stroke={18}>DECLASSIFIED</Outline>
        </Slam>
        <Slam at={20} rot={2}>
          <div style={{ fontFamily: DISPLAY, fontSize: 78, color: "#111", background: "#FFD400", padding: "18px 40px 6px", borderRadius: 18, border: "8px solid #111", marginTop: 16 }}>
            UNIVERSITY SURVIVAL GUIDE
          </div>
        </Slam>
        <div style={{ marginTop: 40 }}>
          <Stamp at={38} size={110} rot={-7} color="#24C35A">❤️ HEALTH EDITION</Stamp>
        </div>
      </AbsoluteFill>
      <Sfx at={0} name="music_intro" vol={0.75} />
      <Sfx at={2} name="pop1" vol={0.5} />
      <Sfx at={10} name="whoosh3" vol={0.5} />
      <Sfx at={20} name="pop2" vol={0.6} />
      <Sfx at={38} name="boom" vol={0.7} />
      <Sfx at={138} name="riser" vol={0.45} />
    </AbsoluteFill>
  );
};

// ───────────────── STARRING ─────────────────
const CAST = [
  { name: "ALEX", role: "Your guide (allegedly)", src: "intro", at: 4.6, color: "#FF3D7F", rot: -4 },
  { name: "ALAN", role: "Mr. Practical", src: "t2_alan", at: 1.2, color: "#00C2FF", rot: 3 },
  { name: "GAEL", role: "Professional napper", src: "t1_gael", at: 0.5, color: "#FFD400", rot: -2 },
];
const Starring: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <PopBg color="#FF7A00" color2="#5A1A00" />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 50 }}>
        <Slam at={0}>
          <Outline size={110} color="#FFD400">STARRING</Outline>
        </Slam>
      </AbsoluteFill>
      <AbsoluteFill style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 50, paddingTop: 60 }}>
        {CAST.map((c, i) => {
          const at = 12 + i * 32;
          const s = spring({ frame: f - at, fps: 30, config: { damping: 13 } });
          return (
            <div
              key={c.name}
              style={{
                width: 520,
                transform: `translateY(${interpolate(s, [0, 1], [900, 0])}px) rotate(${c.rot}deg)`,
                background: "white",
                padding: 16,
                paddingBottom: 24,
                borderRadius: 18,
                boxShadow: "0 18px 0 rgba(0,0,0,0.35)",
              }}
            >
              <Still src={c.src} at={c.at} style={{ width: 488, height: 520, borderRadius: 10 }} />
              <div style={{ fontFamily: DISPLAY, fontSize: 92, color: "#111", textAlign: "center", marginTop: 14, lineHeight: 1 }}>
                <span style={{ background: c.color, padding: "6px 24px 0", borderRadius: 12 }}>{c.name}</span>
              </div>
              <div style={{ fontFamily: MARKER, fontSize: 38, color: "#333", textAlign: "center", marginTop: 12 }}>{c.role}</div>
              <Sfx at={at} name="whoosh1" vol={0.5} />
              <Sfx at={at + 6} name="pop1" vol={0.5} />
            </div>
          );
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 46 }}>
        <div style={{ opacity: interpolate(f, [120, 135], [0, 1], clamp), fontFamily: BODY, fontWeight: 900, fontSize: 40, color: "white", background: "#111", padding: "12px 30px", borderRadius: 14 }}>
          ⭐ Main characters: Alex · Alan · Gael &nbsp;|&nbsp; Extras: Nicole · Mafer · Fer
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ───────────────── TABLE OF CONTENTS ─────────────────
const Toc: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Notebook />
      <AbsoluteFill style={{ padding: "90px 0 0 330px" }}>
        <Slam at={0} rot={-2}>
          <div style={{ fontFamily: MARKER, fontSize: 100, color: "#1B3A9B" }}>Today's survival guide:</div>
        </Slam>
        {TIPS.map((t, i) => {
          const at = 18 + i * 22;
          const s = spring({ frame: f - at, fps: 30, config: { damping: 12 } });
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 28, marginTop: 30, opacity: s, transform: `translateX(${(1 - s) * 200}px)` }}>
              <div style={{ fontFamily: DISPLAY, fontSize: 72, color: "white", background: t.color, width: 130, textAlign: "center", padding: "14px 0 2px", borderRadius: 18, border: "6px solid #111" }}>#{t.n}</div>
              <div style={{ fontFamily: DISPLAY, fontSize: 64, color: "#111" }}>
                {t.emoji} {t.sub.toUpperCase()}
              </div>
              <Sfx at={at} name="pop1" vol={0.5} />
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Notebook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#FFFDF4" }}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent 0 78px, #9CC3F0 78px 81px)", backgroundPosition: `0 ${f * 0.4}px` }} />
      <div style={{ position: "absolute", left: 260, top: 0, bottom: 0, width: 5, background: "#F27D7D" }} />
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 90, top: 80 + i * 130, width: 60, height: 60, borderRadius: 30, background: "#ddd", boxShadow: "inset 0 6px 8px rgba(0,0,0,0.25)" }} />
      ))}
    </AbsoluteFill>
  );
};

// ───────────────── TIP TITLE ─────────────────
const Tip: React.FC<{ tip: number }> = ({ tip }) => {
  const t = TIPS[tip];
  const f = useCurrentFrame();
  const words = t.title.split(" ");
  return (
    <AbsoluteFill>
      <PopBg color={t.color} color2="#111" />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ position: "absolute", fontFamily: DISPLAY, fontSize: 900, color: "rgba(255,255,255,0.12)", transform: `scale(${1 + f / 600})`, lineHeight: 1 }}>#{t.n}</div>
        <Slam at={0} rot={-5}>
          <Stamp size={130} rot={0} color="#111">TIP #{t.n}</Stamp>
        </Slam>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", maxWidth: 1600, gap: "0 30px", marginTop: 40 }}>
          {words.map((w, i) => (
            <Slam key={i} at={10 + i * 4}>
              <Outline size={110}>{w}</Outline>
            </Slam>
          ))}
        </div>
        <div style={{ marginTop: 30, opacity: interpolate(f, [30, 40], [0, 1], clamp), fontFamily: MARKER, fontSize: 62, color: "white", textShadow: "0 6px 0 #000" }}>
          {t.emoji} {t.sub}
        </div>
      </AbsoluteFill>
      <Sfx at={0} name="boom" vol={0.55} />
      <Sfx at={2} name="ding" vol={0.4} />
      {words.map((_, i) => (
        <Sfx key={i} at={10 + i * 4} name="pop2" vol={0.35} />
      ))}
    </AbsoluteFill>
  );
};

// ───────────────── RECAP ─────────────────
const Recap: React.FC<{ tip: number; items: string[] }> = ({ tip, items }) => {
  const t = TIPS[tip];
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Notebook />
      <AbsoluteFill style={{ padding: "80px 0 0 330px" }}>
        <Slam at={0} rot={-2}>
          <div style={{ fontFamily: DISPLAY, fontSize: 96, color: "#111" }}>
            TIP #{t.n} RECAP <span style={{ color: t.color, WebkitTextStroke: "4px #111" }}>✔</span>
          </div>
        </Slam>
        {items.map((it, i) => {
          const at = 22 + i * 28;
          const s = spring({ frame: f - at, fps: 30, config: { damping: 12 } });
          const strike = interpolate(f, [at + 10, at + 20], [0, 100], clamp);
          return (
            <div key={i} style={{ marginTop: 36, display: "flex", alignItems: "center", gap: 26, opacity: f < at ? 0 : 1 }}>
              <div style={{ width: 70, height: 70, border: "6px solid #111", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", background: "white" }}>
                <span style={{ fontFamily: DISPLAY, fontSize: 70, color: "#24C35A", transform: `scale(${s})`, lineHeight: 1, marginTop: 10 }}>✓</span>
              </div>
              <div style={{ fontFamily: MARKER, fontSize: 66, color: "#1B3A9B", position: "relative" }}>
                {it}
                <div style={{ position: "absolute", left: 0, bottom: 6, height: 22, width: `${strike}%`, background: t.color, opacity: 0.35, zIndex: -1 }} />
              </div>
              <Sfx at={at} name="pop1" vol={0.45} />
            </div>
          );
        })}
      </AbsoluteFill>
      <Sfx at={0} name="swipe_page" vol={0.5} />
    </AbsoluteFill>
  );
};

// ───────────────── FUN FACT ─────────────────
const Fact: React.FC<{ tip: number; text: string; emoji: string }> = ({ tip, text, emoji }) => {
  const t = TIPS[tip];
  const f = useCurrentFrame();
  const chars = Math.floor(interpolate(f, [18, 18 + text.length * 1.1], [0, text.length], clamp));
  return (
    <AbsoluteFill>
      <PopBg color="#1D1F3B" color2="#050510" />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "row", gap: 70, padding: 120 }}>
        <Slam at={0} rot={-8}>
          <div style={{ fontSize: 360, lineHeight: 1, transform: `rotate(${Math.sin(f / 10) * 8}deg)` }}>{emoji}</div>
        </Slam>
        <div style={{ maxWidth: 1100 }}>
          <Slam at={6} rot={-3}>
            <div style={{ display: "inline-block", fontFamily: DISPLAY, fontSize: 90, color: "#111", background: t.color, padding: "16px 34px 4px", borderRadius: 18, border: "7px solid white" }}>🤓 FUN FACT</div>
          </Slam>
          <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 64, color: "white", marginTop: 40, lineHeight: 1.25 }}>
            {text.slice(0, chars)}
            <span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0, color: t.color }}>▌</span>
          </div>
        </div>
      </AbsoluteFill>
      <Sfx at={0} name="sparkle" vol={0.4} />
      <Sfx at={18} name="tick" vol={0.15} dur={Math.min(5, text.length * 1.1 / 30)} />
    </AbsoluteFill>
  );
};

// ───────────────── QUIZ ─────────────────
const QuizIntro: React.FC = () => (
  <AbsoluteFill>
    <PopBg color="#FF3D7F" color2="#3A0018" />
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <Slam at={0} rot={-6}>
        <Outline size={260} color="#FFD400" stroke={22}>POP QUIZ!</Outline>
      </Slam>
      <Slam at={18}>
        <div style={{ fontFamily: MARKER, fontSize: 70, color: "white", marginTop: 20, textShadow: "0 6px 0 #000" }}>Were you paying attention? 👀</div>
      </Slam>
    </AbsoluteFill>
    <Sfx at={0} name="boom" vol={0.6} />
    <Sfx at={18} name="boing" vol={0.5} />
  </AbsoluteFill>
);

const Quiz: React.FC<{ q: string; a: string[]; ok: number; note?: string }> = ({ q, a, ok, note }) => {
  const f = useCurrentFrame();
  const reveal = 150;
  const cd = Math.max(0, 3 - Math.floor((f - 60) / 30));
  return (
    <AbsoluteFill>
      <PopBg color="#00A6D6" color2="#001A2A" />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 90 }}>
        <Slam at={0} rot={-1}>
          <div style={{ fontFamily: DISPLAY, fontSize: 86, color: "#111", background: "white", padding: "26px 50px 12px", borderRadius: 26, border: "8px solid #111", maxWidth: 1600, textAlign: "center", boxShadow: "0 16px 0 rgba(0,0,0,0.35)" }}>
            {q}
          </div>
        </Slam>
        <div style={{ display: "flex", gap: 40, marginTop: 90 }}>
          {a.map((x, i) => {
            const at = 12 + i * 8;
            const s = spring({ frame: f - at, fps: 30, config: { damping: 12 } });
            const shown = f >= reveal;
            const good = i === ok;
            const bg = shown ? (good ? "#24C35A" : "#555") : ["#FF3D7F", "#FFD400", "#7B61FF"][i];
            const sc = shown && good ? 1 + 0.08 * spring({ frame: f - reveal, fps: 30, config: { damping: 6 } }) : 1;
            return (
              <div
                key={i}
                style={{
                  width: 500,
                  minHeight: 230,
                  background: bg,
                  borderRadius: 26,
                  border: "8px solid #111",
                  padding: 26,
                  transform: `translateY(${(1 - s) * 500}px) scale(${sc})`,
                  opacity: shown && !good ? 0.5 : 1,
                  boxShadow: "0 14px 0 rgba(0,0,0,0.35)",
                }}
              >
                <div style={{ fontFamily: DISPLAY, fontSize: 80, color: "#111" }}>{"ABC"[i]}</div>
                <div style={{ fontFamily: BODY, fontWeight: 900, fontSize: 48, color: "#111" }}>
                  {x} {shown && good ? "✅" : ""}
                </div>
              </div>
            );
          })}
        </div>
        {f >= 60 && f < reveal ? (
          <div style={{ marginTop: 50, fontFamily: DISPLAY, fontSize: 120, color: "white", WebkitTextStroke: "10px #111", paintOrder: "stroke fill" }}>{cd > 0 ? cd : "⏰"}</div>
        ) : null}
        {f >= reveal && note ? (
          <div style={{ marginTop: 50, fontFamily: MARKER, fontSize: 64, color: "white", textShadow: "0 6px 0 #000" }}>{note}</div>
        ) : null}
      </AbsoluteFill>
      <Sfx at={0} name="pop2" vol={0.5} />
      <Sfx at={60} name="tick" vol={0.4} dur={3} />
      <Sfx at={reveal} name="ding" vol={0.6} />
    </AbsoluteFill>
  );
};

// ───────────────── BOX BREATHING ─────────────────
const PHASES = ["INHALE", "HOLD", "EXHALE", "HOLD"];
const Breathing: React.FC<{ bg: string; bgAt: number }> = ({ bg, bgAt }) => {
  const f = useCurrentFrame();
  const intro = 60;
  const t = Math.max(0, (f - intro) / 30);
  const ph = Math.min(3, Math.floor(t / 4));
  const within = t - ph * 4;
  const count = f < intro ? 0 : Math.min(4, Math.floor(within) + 1);
  const side = 520;
  // dot position around square (clockwise from bottom-left going up)
  const prog = Math.min(1, within / 4);
  const pts = [
    [0, side, 0, 0],
    [0, 0, side, 0],
    [side, 0, side, side],
    [side, side, 0, side],
  ][ph];
  const dx = pts[0] + (pts[2] - pts[0]) * prog;
  const dy = pts[1] + (pts[3] - pts[1]) * prog;
  const circle = ph === 0 ? 0.5 + 0.5 * prog : ph === 1 ? 1 : ph === 2 ? 1 - 0.5 * prog : 0.5;
  const colors = ["#7CFF4F", "#00C2FF", "#FF7A00", "#B78CFF"];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ filter: "blur(22px) brightness(0.55)", transform: "scale(1.1)" }}>
        <Still src={bg} at={bgAt} style={{ width: "100%", height: "100%" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        {f < intro ? (
          <Slam at={0}>
            <Outline size={130} color="#7CFF4F">LET'S BREATHE TOGETHER 🌬️</Outline>
            <div style={{ fontFamily: MARKER, fontSize: 60, color: "white", textAlign: "center", marginTop: 20 }}>Box breathing · one quick round</div>
          </Slam>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: 120 }}>
            <div style={{ position: "relative", width: side, height: side, border: "14px solid rgba(255,255,255,0.85)", borderRadius: 30 }}>
              <div
                style={{
                  position: "absolute",
                  left: side / 2 - 14,
                  top: side / 2 - 14,
                  width: 400,
                  height: 400,
                  marginLeft: -186,
                  marginTop: -186,
                  borderRadius: 200,
                  background: `radial-gradient(circle, ${colors[ph]}cc, ${colors[ph]}22)`,
                  transform: `scale(${circle})`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: dx - 39,
                  top: dy - 39,
                  width: 64,
                  height: 64,
                  borderRadius: 32,
                  background: "white",
                  boxShadow: `0 0 40px ${colors[ph]}`,
                }}
              />
            </div>
            <div style={{ width: 700 }}>
              <Outline size={170} color={colors[ph]}>{PHASES[ph]}</Outline>
              <div style={{ fontFamily: DISPLAY, fontSize: 220, color: "white", lineHeight: 1 }}>{count}</div>
              <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 44, color: "white", opacity: 0.9 }}>{["breathe in through your nose", "keep it in…", "slowly let it go", "relax…"][ph]}</div>
            </div>
          </div>
        )}
      </AbsoluteFill>
      <Sfx at={0} name="sparkle" vol={0.35} />
      {[0, 1, 2, 3].map((i) => (
        <Sfx key={i} at={intro + i * 120} name="ding" vol={0.25} />
      ))}
      <Sfx at={intro} name="breath" vol={0.35} dur={16} />
    </AbsoluteFill>
  );
};

// ───────────────── END / BLOOPERS / CREDITS ─────────────────
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <PopBg color="#2B2D9B" color2="#0B0B2A" />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <Slam at={0} rot={-3}>
          <div style={{ fontFamily: MARKER, fontSize: 90, color: "#FFD400" }}>Alex's</div>
        </Slam>
        <Slam at={6}>
          <Outline size={160} color="#FF3D7F" stroke={16}>DECLASSIFIED</Outline>
        </Slam>
        <Slam at={12}>
          <div style={{ fontFamily: DISPLAY, fontSize: 72, color: "#111", background: "#FFD400", padding: "16px 36px 4px", borderRadius: 16, border: "7px solid #111", marginTop: 14 }}>
            UNIVERSITY SURVIVAL GUIDE — HEALTH
          </div>
        </Slam>
        <div style={{ marginTop: 60, fontFamily: BODY, fontWeight: 900, fontSize: 64, color: "white", opacity: interpolate(f, [40, 55], [0, 1], clamp) }}>
          Thanks for watching! Stay healthy 💪
        </div>
      </AbsoluteFill>
      <Sfx at={0} name="boom" vol={0.5} />
      <Sfx at={12} name="pop2" vol={0.5} />
      <Sfx at={40} name="sparkle" vol={0.4} />
    </AbsoluteFill>
  );
};

const Bloopers: React.FC = () => (
  <AbsoluteFill>
    <PopBg color="#FF3D7F" color2="#200010" />
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <Stamp at={0} size={200} rot={-6} color="#FFD400" style={{ background: "#111" }}>
        BLOOPERS 🎬
      </Stamp>
    </AbsoluteFill>
    <Sfx at={0} name="scratch" vol={0.55} />
    <Sfx at={4} name="crowd_laugh" vol={0.4} dur={2.5} />
  </AbsoluteFill>
);

const CREDITS: [string, string][] = [
  ["STARRING", ""],
  ["Alex", "the guide"],
  ["Alan", "Mr. Practical"],
  ["Gael", "the professional napper"],
  ["FEATURING (EXTRAS)", ""],
  ["Nicole", "brutally honest"],
  ["Mafer", "hydration queen"],
  ["Fer", "stressed beyond repair"],
  ["MUSIC & SOUND EFFECTS", ""],
  ["Epidemic Sound", "licensed"],
  ["ENGLISH FINAL PROJECT", ""],
  ["Ned's Declassified University Survival Guide", "2026"],
];
const Credits: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [0, 270], [1080, -1150]);
  return (
    <AbsoluteFill>
      <PopBg color="#151530" color2="#000" rays={false} />
      <AbsoluteFill style={{ alignItems: "center", transform: `translateY(${y}px)` }}>
        {CREDITS.map(([a, b], i) =>
          b === "" ? (
            <div key={i} style={{ fontFamily: DISPLAY, fontSize: 64, color: "#FFD400", marginTop: i ? 70 : 0 }}>{a}</div>
          ) : (
            <div key={i} style={{ fontFamily: BODY, fontWeight: 900, fontSize: 56, color: "white", marginTop: 12 }}>
              {a} <span style={{ fontFamily: MARKER, fontWeight: 400, color: "#9CC3F0", fontSize: 44 }}>— {b}</span>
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
    case "fact": body = <Fact tip={d.tip} text={d.text} emoji={d.emoji} />; break;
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
