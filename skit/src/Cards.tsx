import React from "react";
import { AbsoluteFill, Freeze, interpolate, OffthreadVideo, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Brain, Check, Clapperboard, Footprints, Lightbulb, Moon, Salad, Sparkles, Wind } from "lucide-react";
import { CardItem, TIPS, Trans } from "./data";
import { clamp, FadeUp, FONT, glass, GlassBg, Rise, Sfx, TransWrap } from "./fx";

const TIP_ICONS = [Moon, Salad, Brain, Footprints];
const TIP_BG: [string, number][] = [
  ["t1_alex", 4],
  ["t2_alex", 3],
  ["t3_fer", 2],
  ["t4_a", 3],
];
const SMALL = new Set(["on", "the", "of", "from", "and", "a", "to", "in", "your"]);
const nice = (t: string) =>
  t.toLowerCase().split(" ").map((w, i) => (i > 0 && SMALL.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(" ");

const useS = (at: number, damping = 22) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - at, fps, config: { damping, stiffness: 120 } });
};

const Still: React.FC<{ src: string; at: number; style?: React.CSSProperties }> = ({ src, at, style }) => (
  <div style={{ overflow: "hidden", position: "relative", ...style }}>
    <Freeze frame={Math.round(at * 30)}>
      <OffthreadVideo src={staticFile(`clips/${src}.mp4`)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </Freeze>
  </div>
);

const Kicker: React.FC<{ children: React.ReactNode; color?: string; at?: number }> = ({ children, color = "#7CC4FF", at = 0 }) => (
  <FadeUp at={at} dist={20}>
    <div
      style={{
        ...glass(0.8),
        borderRadius: 999,
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        padding: "12px 28px",
        fontFamily: FONT,
        fontWeight: 600,
        fontSize: 30,
        letterSpacing: 4,
        textTransform: "uppercase",
        color: "rgba(255,255,255,0.92)",
      }}
    >
      <div style={{ width: 12, height: 12, borderRadius: 6, background: color, boxShadow: `0 0 14px ${color}` }} />
      {children}
    </div>
  </FadeUp>
);

const Panel: React.FC<{ at?: number; children: React.ReactNode; style?: React.CSSProperties; strength?: number }> = ({ at = 0, children, style, strength = 1 }) => {
  const s = useS(at);
  return (
    <div
      style={{
        ...glass(strength),
        opacity: s,
        transform: `translateY(${(1 - s) * 50}px) scale(${0.96 + 0.04 * s})`,
        filter: `blur(${(1 - s) * 12}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// ───────────────── TITLE ─────────────────
const Title: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <GlassBg src="intro" at={14} tint="#4F6BFF" tint2="#FF5FA2" />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <Panel at={0} style={{ padding: "70px 110px 76px", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Kicker at={6} color="#FF8FB8">English Final Project</Kicker>
          <div style={{ height: 34 }} />
          <Rise text="Alex's Declassified" at={12} size={128} weight={800} stagger={4} />
          <Rise text="University Survival Guide" at={24} size={78} weight={600} color="rgba(255,255,255,0.86)" stagger={3} style={{ marginTop: 6 }} />
          <FadeUp at={48} style={{ marginTop: 44 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: FONT, fontWeight: 700, fontSize: 50, color: "white" }}>
              <div style={{ width: 70, height: 2, background: "rgba(255,255,255,0.6)" }} />
              <span style={{ background: "linear-gradient(90deg,#8CF5B0,#7CC4FF)", WebkitBackgroundClip: "text", color: "transparent" }}>Health Edition</span>
              <div style={{ width: 70, height: 2, background: "rgba(255,255,255,0.6)" }} />
            </div>
          </FadeUp>
        </Panel>
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: interpolate(f, [0, 10], [1, 0], clamp), background: "white" }} />
      <Sfx at={0} name="music_intro" vol={0.75} />
      <Sfx at={10} name="whoosh3" vol={0.4} />
      <Sfx at={48} name="sparkle" vol={0.35} />
      <Sfx at={138} name="riser" vol={0.4} />
    </AbsoluteFill>
  );
};

// ───────────────── STARRING ─────────────────
const CAST = [
  { name: "Alex", role: "Your guide (allegedly)", src: "intro", at: 4.6, color: "#FF8FB8" },
  { name: "Alan", role: "Mr. Practical", src: "t2_alan", at: 1.2, color: "#7CC4FF" },
  { name: "Gael", role: "Professional napper", src: "t1_gael", at: 0.5, color: "#FFB86B" },
];
const Starring: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <GlassBg src="t2_alan" at={1.2} tint="#FF8A5B" tint2="#7C5CFF" />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 70 }}>
        <Kicker color="#FFB86B">Starring</Kicker>
      </AbsoluteFill>
      <AbsoluteFill style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 46, paddingTop: 40 }}>
        {CAST.map((c, i) => {
          const at = 10 + i * 26;
          const s = spring({ frame: f - at, fps: 30, config: { damping: 22, stiffness: 110 } });
          return (
            <div
              key={c.name}
              style={{
                ...glass(1),
                width: 500,
                padding: 18,
                paddingBottom: 30,
                opacity: s,
                transform: `translateY(${(1 - s) * 140}px) scale(${0.94 + 0.06 * s})`,
                filter: `blur(${(1 - s) * 14}px)`,
              }}
            >
              <Still src={c.src} at={c.at} style={{ width: 464, height: 500, borderRadius: 18 }} />
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 24, paddingLeft: 10 }}>
                <div style={{ width: 8, height: 54, borderRadius: 4, background: c.color, boxShadow: `0 0 16px ${c.color}` }} />
                <div>
                  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 60, color: "white", letterSpacing: -1.5, lineHeight: 1 }}>{c.name}</div>
                  <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: 30, color: "rgba(255,255,255,0.75)", marginTop: 6 }}>{c.role}</div>
                </div>
              </div>
              <Sfx at={at} name="whoosh1" vol={0.35} />
            </div>
          );
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 50 }}>
        <FadeUp at={100}>
          <div style={{ ...glass(0.7), borderRadius: 999, padding: "14px 34px", fontFamily: FONT, fontWeight: 600, fontSize: 32, color: "rgba(255,255,255,0.9)" }}>
            Main characters: Alex · Alan · Gael <span style={{ opacity: 0.45, margin: "0 14px" }}>|</span> Extras: Nicole · Mafer · Fer
          </div>
        </FadeUp>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ───────────────── TABLE OF CONTENTS ─────────────────
const Toc: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <GlassBg src="t1_alan" at={6} tint="#3D7BFF" tint2="#45E0A5" />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <Panel style={{ width: 1300, padding: "60px 80px 70px" }}>
          <Kicker color="#7CC4FF">Today's survival guide</Kicker>
          <div style={{ marginTop: 34 }}>
            {TIPS.map((t, i) => {
              const at = 14 + i * 14;
              const s = spring({ frame: f - at, fps: 30, config: { damping: 22, stiffness: 120 } });
              const Icon = TIP_ICONS[i];
              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 30,
                    padding: "20px 0",
                    borderTop: i ? "1px solid rgba(255,255,255,0.16)" : undefined,
                    opacity: s,
                    transform: `translateX(${(1 - s) * 80}px)`,
                    filter: `blur(${(1 - s) * 10}px)`,
                  }}
                >
                  <div style={{ fontFamily: FONT, fontWeight: 300, fontSize: 40, color: "rgba(255,255,255,0.5)", width: 70 }}>0{t.n}</div>
                  <div style={{ width: 78, height: 78, borderRadius: 22, background: `${t.color}33`, border: `1.5px solid ${t.color}88`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon size={40} color={t.color} strokeWidth={2.2} />
                  </div>
                  <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 58, color: "white", letterSpacing: -1.2 }}>{t.sub}</div>
                  <Sfx at={at} name="pop2" vol={0.28} />
                </div>
              );
            })}
          </div>
        </Panel>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ───────────────── TIP TITLE ─────────────────
const Tip: React.FC<{ tip: number }> = ({ tip }) => {
  const t = TIPS[tip];
  const f = useCurrentFrame();
  const Icon = TIP_ICONS[tip];
  const [bg, at] = TIP_BG[tip];
  const iconS = useS(0, 16);
  return (
    <AbsoluteFill>
      <GlassBg src={bg} at={at} tint={t.color} tint2="#6B5CFF" />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ position: "absolute", fontFamily: FONT, fontWeight: 900, fontSize: 820, color: "rgba(255,255,255,0.06)", letterSpacing: -40, transform: `scale(${1 + f / 900})` }}>0{t.n}</div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div
            style={{
              ...glass(1),
              width: 150,
              height: 150,
              borderRadius: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${iconS}) rotate(${(1 - iconS) * -20}deg)`,
              opacity: iconS,
            }}
          >
            <Icon size={78} color={t.color} strokeWidth={2} />
          </div>
          <div style={{ height: 34 }} />
          <Kicker color={t.color} at={6}>Tip 0{t.n}</Kicker>
          <Rise text={nice(t.title)} at={12} size={104} stagger={3} style={{ maxWidth: 1600, textAlign: "center", marginTop: 26 }} />
          <FadeUp at={34} style={{ marginTop: 20 }}>
            <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: 46, color: "rgba(255,255,255,0.8)" }}>{t.sub}</div>
          </FadeUp>
        </div>
      </AbsoluteFill>
      <Sfx at={0} name="whoosh3" vol={0.45} />
      <Sfx at={4} name="ding" vol={0.25} />
    </AbsoluteFill>
  );
};

// ───────────────── RECAP ─────────────────
const Recap: React.FC<{ tip: number; items: string[] }> = ({ tip, items }) => {
  const t = TIPS[tip];
  const f = useCurrentFrame();
  const [bg, at0] = TIP_BG[tip];
  return (
    <AbsoluteFill>
      <GlassBg src={bg} at={at0 + 2} tint={t.color} tint2="#3B2BFF" />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <Panel style={{ width: 1360, padding: "56px 76px 64px" }}>
          <Kicker color={t.color}>Tip 0{t.n} · Recap</Kicker>
          <div style={{ marginTop: 30 }}>
            {items.map((it, i) => {
              const at = 16 + i * 24;
              const s = spring({ frame: f - at, fps: 30, config: { damping: 20, stiffness: 140 } });
              const ck = spring({ frame: f - at - 8, fps: 30, config: { damping: 12, stiffness: 180 } });
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 28, padding: "18px 0", opacity: s, transform: `translateY(${(1 - s) * 30}px)`, filter: `blur(${(1 - s) * 8}px)` }}>
                  <div style={{ width: 62, height: 62, borderRadius: 31, background: ck > 0.05 ? t.color : "rgba(255,255,255,0.1)", border: "1.5px solid rgba(255,255,255,0.4)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <div style={{ transform: `scale(${ck})` }}>
                      <Check size={36} color="#0b0d17" strokeWidth={3.2} />
                    </div>
                  </div>
                  <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 54, color: "white", letterSpacing: -0.8 }}>{it}</div>
                  <Sfx at={at + 8} name="pop2" vol={0.3} />
                </div>
              );
            })}
          </div>
        </Panel>
      </AbsoluteFill>
      <Sfx at={0} name="swipe_page" vol={0.35} />
    </AbsoluteFill>
  );
};

// ───────────────── FUN FACT ─────────────────
const Fact: React.FC<{ tip: number; text: string }> = ({ tip, text }) => {
  const t = TIPS[tip];
  const f = useCurrentFrame();
  const [bg, at0] = TIP_BG[tip];
  const words = text.split(" ");
  const shown = Math.floor(interpolate(f, [16, 16 + words.length * 3.2], [0, words.length], clamp));
  return (
    <AbsoluteFill>
      <GlassBg src={bg} at={at0 + 4} tint="#2A2F6B" tint2={t.color} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <Panel style={{ width: 1440, padding: "60px 80px 70px", display: "flex", gap: 60, alignItems: "flex-start" }}>
          <div style={{ width: 140, height: 140, borderRadius: 40, flexShrink: 0, background: `${t.color}30`, border: `1.5px solid ${t.color}99`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 60px ${t.color}55` }}>
            <Lightbulb size={72} color={t.color} strokeWidth={2} />
          </div>
          <div>
            <Kicker color={t.color} at={4}>Did you know?</Kicker>
            <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 58, color: "white", marginTop: 30, lineHeight: 1.28, letterSpacing: -0.8 }}>
              {words.map((w, i) => (
                <span key={i} style={{ opacity: i < shown ? 1 : 0.14, transition: "none" }}>
                  {w}{" "}
                </span>
              ))}
            </div>
          </div>
        </Panel>
      </AbsoluteFill>
      <Sfx at={0} name="sparkle" vol={0.3} />
    </AbsoluteFill>
  );
};

// ───────────────── QUIZ ─────────────────
const QuizIntro: React.FC = () => (
  <AbsoluteFill>
    <GlassBg src="out_a" at={3} tint="#FF5FA2" tint2="#FFB86B" />
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <Kicker color="#FF8FB8">Final round</Kicker>
      <Rise text="Pop Quiz" at={6} size={220} weight={900} stagger={5} style={{ marginTop: 20 }} />
      <FadeUp at={22} style={{ marginTop: 10 }}>
        <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: 50, color: "rgba(255,255,255,0.85)" }}>Were you paying attention?</div>
      </FadeUp>
    </AbsoluteFill>
    <Sfx at={0} name="whoosh3" vol={0.45} />
    <Sfx at={6} name="boom" vol={0.35} />
  </AbsoluteFill>
);

const Quiz: React.FC<{ q: string; a: string[]; ok: number; note?: string }> = ({ q, a, ok, note }) => {
  const f = useCurrentFrame();
  const reveal = 150;
  const cd = Math.max(0, 3 - Math.floor((f - 60) / 30));
  const prog = interpolate(f, [60, reveal], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <GlassBg tint="#3D6BFF" tint2="#B45CFF" />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 110 }}>
        <Kicker color="#7CC4FF">Question</Kicker>
        <Rise text={q} at={4} size={78} stagger={2} style={{ maxWidth: 1600, textAlign: "center", marginTop: 26 }} />
        <div style={{ display: "flex", gap: 36, marginTop: 80 }}>
          {a.map((x, i) => {
            const at = 14 + i * 6;
            const s = spring({ frame: f - at, fps: 30, config: { damping: 20, stiffness: 120 } });
            const shown = f >= reveal;
            const good = i === ok;
            const pop = shown && good ? spring({ frame: f - reveal, fps: 30, config: { damping: 10 } }) : 0;
            return (
              <div
                key={i}
                style={{
                  ...glass(1),
                  width: 490,
                  minHeight: 220,
                  padding: "30px 34px",
                  background: shown && good ? "linear-gradient(135deg, rgba(140,245,176,0.55), rgba(140,245,176,0.18))" : glass(1).background,
                  border: shown && good ? "2px solid rgba(140,245,176,0.95)" : glass(1).border,
                  transform: `translateY(${(1 - s) * 120}px) scale(${1 + 0.05 * pop})`,
                  opacity: s * (shown && !good ? 0.4 : 1),
                  filter: `blur(${(1 - s) * 10}px)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ width: 64, height: 64, borderRadius: 20, background: "rgba(255,255,255,0.16)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 38, color: "white" }}>{"ABC"[i]}</div>
                  {shown && good ? (
                    <div style={{ width: 58, height: 58, borderRadius: 29, background: "#8CF5B0", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop})` }}>
                      <Check size={34} color="#0b0d17" strokeWidth={3.4} />
                    </div>
                  ) : null}
                </div>
                <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 44, color: "white", marginTop: 22, letterSpacing: -0.6, lineHeight: 1.15 }}>{x}</div>
              </div>
            );
          })}
        </div>
        <div style={{ height: 110, marginTop: 50, display: "flex", alignItems: "center" }}>
          {f >= 60 && f < reveal ? (
            <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
              <div style={{ ...glass(0.9), width: 96, height: 96, borderRadius: 48, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 52, color: "white" }}>{cd || 0}</div>
              <div style={{ width: 600, height: 10, borderRadius: 5, background: "rgba(255,255,255,0.18)", overflow: "hidden" }}>
                <div style={{ width: `${prog * 100}%`, height: "100%", background: "linear-gradient(90deg,#7CC4FF,#FF8FB8)" }} />
              </div>
            </div>
          ) : null}
          {f >= reveal && note ? (
            <FadeUp at={reveal + 4}>
              <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 48, color: "rgba(255,255,255,0.92)" }}>{note}</div>
            </FadeUp>
          ) : null}
        </div>
      </AbsoluteFill>
      <Sfx at={0} name="whoosh1" vol={0.35} />
      <Sfx at={60} name="tick" vol={0.3} dur={3} />
      <Sfx at={reveal} name="ding" vol={0.5} />
    </AbsoluteFill>
  );
};

// ───────────────── BOX BREATHING ─────────────────
const PHASES = ["Inhale", "Hold", "Exhale", "Hold"];
const HINTS = ["Breathe in through your nose", "Keep it in", "Slowly let it go", "Relax"];
const Breathing: React.FC<{ bg: string; bgAt: number }> = ({ bg, bgAt }) => {
  const f = useCurrentFrame();
  const intro = 60;
  const t = Math.max(0, (f - intro) / 30);
  const ph = Math.min(3, Math.floor(t / 4));
  const within = t - ph * 4;
  const count = f < intro ? 0 : Math.min(4, Math.floor(within) + 1);
  const side = 500;
  const prog = Math.min(1, within / 4);
  const pts = [
    [0, side, 0, 0],
    [0, 0, side, 0],
    [side, 0, side, side],
    [side, side, 0, side],
  ][ph];
  const dx = pts[0] + (pts[2] - pts[0]) * prog;
  const dy = pts[1] + (pts[3] - pts[1]) * prog;
  const circle = ph === 0 ? 0.45 + 0.55 * prog : ph === 1 ? 1 : ph === 2 ? 1 - 0.55 * prog : 0.45;
  const colors = ["#8CF5B0", "#7CC4FF", "#FFB86B", "#C9A8FF"];
  const c = colors[ph];
  return (
    <AbsoluteFill>
      <GlassBg src={bg} at={bgAt} tint={c} tint2="#4B5BFF" />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        {f < intro ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <FadeUp>
              <div style={{ ...glass(1), width: 130, height: 130, borderRadius: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Wind size={68} color="#8CF5B0" strokeWidth={2} />
              </div>
            </FadeUp>
            <Rise text="Let's breathe together" at={6} size={120} stagger={3} style={{ marginTop: 34 }} />
            <FadeUp at={20} style={{ marginTop: 16 }}>
              <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: 46, color: "rgba(255,255,255,0.8)" }}>Box breathing · one quick round</div>
            </FadeUp>
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: 130 }}>
            <div style={{ ...glass(0.9), position: "relative", width: side, height: side, borderRadius: 44 }}>
              <div
                style={{
                  position: "absolute",
                  left: side / 2 - 200,
                  top: side / 2 - 200,
                  width: 400,
                  height: 400,
                  borderRadius: 200,
                  background: `radial-gradient(circle, ${c}bb 0%, ${c}33 55%, transparent 72%)`,
                  transform: `scale(${circle})`,
                }}
              />
              <div style={{ position: "absolute", left: dx - 24, top: dy - 24, width: 48, height: 48, borderRadius: 24, background: "white", boxShadow: `0 0 36px ${c}, 0 0 10px white` }} />
            </div>
            <div style={{ width: 640 }}>
              <Kicker color={c}>Step {ph + 1} of 4</Kicker>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 150, color: "white", letterSpacing: -5, lineHeight: 1.05, marginTop: 20 }}>{PHASES[ph]}</div>
              <div style={{ fontFamily: FONT, fontWeight: 300, fontSize: 200, color: c, lineHeight: 1 }}>{count}</div>
              <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: 44, color: "rgba(255,255,255,0.85)", marginTop: 10 }}>{HINTS[ph]}</div>
            </div>
          </div>
        )}
      </AbsoluteFill>
      <Sfx at={0} name="sparkle" vol={0.3} />
      {[0, 1, 2, 3].map((i) => (
        <Sfx key={i} at={intro + i * 120} name="ding" vol={0.2} />
      ))}
      <Sfx at={intro} name="breath" vol={0.3} dur={16} />
    </AbsoluteFill>
  );
};

// ───────────────── END / BLOOPERS / CREDITS ─────────────────
const End: React.FC = () => (
  <AbsoluteFill>
    <GlassBg src="out_five" at={2} tint="#4F6BFF" tint2="#FF5FA2" />
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <Panel style={{ padding: "64px 110px 70px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Kicker color="#8CF5B0">That's a wrap</Kicker>
        <Rise text="Alex's Declassified" at={8} size={110} stagger={3} style={{ marginTop: 28 }} />
        <Rise text="University Survival Guide · Health" at={18} size={58} weight={600} color="rgba(255,255,255,0.85)" stagger={2} style={{ marginTop: 8 }} />
        <FadeUp at={40} style={{ marginTop: 44 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: FONT, fontWeight: 700, fontSize: 52 }}>
            <Sparkles size={44} color="#FFB86B" />
            <span style={{ background: "linear-gradient(90deg,#FFB86B,#FF8FB8)", WebkitBackgroundClip: "text", color: "transparent" }}>Thanks for watching. Stay healthy!</span>
          </div>
        </FadeUp>
      </Panel>
    </AbsoluteFill>
    <Sfx at={0} name="whoosh3" vol={0.4} />
    <Sfx at={40} name="sparkle" vol={0.35} />
  </AbsoluteFill>
);

const Bloopers: React.FC = () => {
  const s = useS(0, 14);
  return (
    <AbsoluteFill>
      <GlassBg src="bl_1" at={1} tint="#FF5FA2" tint2="#FFB86B" />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ ...glass(1), width: 140, height: 140, borderRadius: 42, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${s}) rotate(${(1 - s) * 25}deg)`, opacity: s }}>
          <Clapperboard size={74} color="#FF8FB8" strokeWidth={2} />
        </div>
        <Rise text="Bloopers" at={6} size={200} weight={900} stagger={4} style={{ marginTop: 26 }} />
        <FadeUp at={18}>
          <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: 46, color: "rgba(255,255,255,0.8)" }}>It took a few takes.</div>
        </FadeUp>
      </AbsoluteFill>
      <Sfx at={0} name="scratch" vol={0.45} />
      <Sfx at={4} name="crowd_laugh" vol={0.35} dur={2.5} />
    </AbsoluteFill>
  );
};

const CREDITS: [string, string][] = [
  ["Starring", ""],
  ["Alex", "The guide"],
  ["Alan", "Mr. Practical"],
  ["Gael", "The professional napper"],
  ["Featuring", ""],
  ["Nicole", "Brutally honest"],
  ["Mafer", "Hydration queen"],
  ["Fer", "Stressed beyond repair"],
  ["Music & sound", ""],
  ["Epidemic Sound", "Licensed"],
  ["English Final Project", ""],
  ["Alex's Declassified University Survival Guide", "2026"],
];
const Credits: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [0, 270], [1080, -1250]);
  return (
    <AbsoluteFill>
      <GlassBg tint="#2E3BFF" tint2="#B45CFF" />
      <AbsoluteFill style={{ alignItems: "center", transform: `translateY(${y}px)` }}>
        {CREDITS.map(([a, b], i) =>
          b === "" ? (
            <div key={i} style={{ fontFamily: FONT, fontWeight: 600, fontSize: 30, letterSpacing: 6, textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginTop: i ? 90 : 0 }}>
              {a}
            </div>
          ) : (
            <div key={i} style={{ textAlign: "center", marginTop: 22 }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 60, color: "white", letterSpacing: -1.2 }}>{a}</div>
              <div style={{ fontFamily: FONT, fontWeight: 400, fontSize: 32, color: "rgba(255,255,255,0.65)", marginTop: 2 }}>{b}</div>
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
