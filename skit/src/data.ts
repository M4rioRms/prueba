// Edit decision list for "Alex's Declassified University Survival Guide — HEALTH".
// All times are in seconds. Subtitle times are in SOURCE-clip seconds and are
// converted to segment time with (t - srcIn) / speed.

export type Trans = "whip" | "zoom" | "glitch" | "flash" | "spin" | "slide" | "cut";

export type Line = [text: string, from: number, to: number];
export type Sticker = {
  t: number;
  text: string;
  x: number; // % of width (center)
  y: number; // % of height (center)
  rot?: number;
  color?: string;
  dur?: number;
  size?: number;
  sfx?: string;
};
export type Zoom = { t: number; to: number; s: number; ox?: number; oy?: number };
export type Sfx = { t: number; name: string; vol?: number; dur?: number };

export type ClipItem = {
  kind: "clip";
  src: string;
  dur: number; // seconds of the segment file
  srcIn: number;
  speed?: number;
  trans: Trans;
  lines?: Line[];
  stickers?: Sticker[];
  zooms?: Zoom[];
  shakes?: { t: number; to: number; amp?: number }[];
  sfx?: Sfx[];
  checklist?: { title: string; items: { t: number; text: string }[]; left?: boolean };
  nameTag?: { t: number; name: string; role: string; color: string };
  freezeEnd?: number; // seconds of freeze-frame appended at the end
  freezeLabel?: string;
  replay?: boolean;
  bloop?: boolean;
  graph?: { t: number; to: number };
  progress?: { t: number; to: number; label: string };
  redFlash?: number;
  section: number; // 0 intro, 1..4 tips, 5 outro, 6 bloopers
  music?: number; // music volume under this clip
};

export type CardItem = {
  kind: "card";
  type:
    | "title"
    | "starring"
    | "toc"
    | "tip"
    | "recap"
    | "fact"
    | "quizIntro"
    | "quiz"
    | "breathing"
    | "end"
    | "bloopers"
    | "credits";
  dur: number;
  trans: Trans;
  data?: Record<string, unknown>;
  section: number;
  bg?: string; // clip used as blurred background
  bgAt?: number;
};

export type Item = ClipItem | CardItem;

export const MAIN = ["#FFD400", "#FF3D7F", "#00C2FF", "#7CFF4F", "#FF7A00"];

export const TIPS = [
  { n: 1, title: "DON'T SURVIVE ON CAFFEINE ALONE", sub: "Sleep & Energy", emoji: "😴", color: "#00C2FF" },
  { n: 2, title: "SURVIVING CAMPUS FOOD", sub: "Nutrition & Hydration", emoji: "🥗", color: "#7CFF4F" },
  { n: 3, title: "MENTAL HEALTH & STRESS", sub: "Keep Your Head from Exploding", emoji: "🧠", color: "#FF3D7F" },
  { n: 4, title: "MOVEMENT & NOT CATCHING EVERY GERM", sub: "Move It & Wash It", emoji: "🧼", color: "#FF7A00" },
];

const c = (o: Omit<ClipItem, "kind">): ClipItem => ({ kind: "clip", ...o });
const k = (o: Omit<CardItem, "kind">): CardItem => ({ kind: "card", ...o });

export const ITEMS: Item[] = [
  // ───────────────────────── INTRO ─────────────────────────
  c({
    src: "intro", dur: 19.0, srcIn: 0.6, trans: "cut", section: 0, music: 0.1,
    lines: [
      ["University is tough.", 1.11, 2.9],
      ["Exams, deadlines, late nights, weird cafeteria food…", 2.9, 9.24],
      ["…and somehow you're supposed to stay healthy?", 9.4, 13.2],
      ["Welcome to Ned's Declassified University Survival Guide…", 13.2, 17.2],
      ["the HEALTH edition!", 17.2, 18.68],
    ],
    sfx: [{ t: 0, name: "riser", vol: 0.5 }],
    stickers: [
      { t: 3.4, text: "📚 EXAMS", x: 22, y: 25, rot: -8, color: "#FF3D7F", sfx: "pop1" },
      { t: 4.6, text: "⏰ DEADLINES", x: 78, y: 22, rot: 7, color: "#00C2FF", sfx: "pop1" },
      { t: 5.8, text: "🌙 LATE NIGHTS", x: 24, y: 55, rot: 5, color: "#7B61FF", sfx: "pop1" },
      { t: 7.0, text: "🤢 WEIRD CAFETERIA FOOD", x: 72, y: 58, rot: -6, color: "#7CFF4F", sfx: "pop2" },
    ],
    zooms: [
      { t: 0, to: 2.6, s: 1.0 },
      { t: 9.0, to: 12.6, s: 1.18, ox: 55, oy: 35 },
      { t: 12.6, to: 18.4, s: 1.32, ox: 55, oy: 35 },
    ],
  }),
  k({ type: "title", dur: 6.5, trans: "flash", section: 0 }),
  k({ type: "starring", dur: 9.5, trans: "whip", section: 0 }),
  k({ type: "toc", dur: 7.5, trans: "glitch", section: 0 }),

  // ───────────────────────── TIP 1 ─────────────────────────
  k({ type: "tip", dur: 4.5, trans: "zoom", section: 1, data: { tip: 0 } }),
  c({
    src: "t1_wake_a", dur: 7.6, srcIn: 0.5, trans: "whip", section: 1, music: 0.08,
    lines: [["Gael! Wake up!", 3.35, 4.74], ["The professor is asking a question!", 4.86, 7.88]],
    sfx: [{ t: 0, name: "snore", vol: 0.55, dur: 3.0 }, { t: 2.9, name: "alarm", vol: 0.35, dur: 1.6 }],
    stickers: [{ t: 0.3, text: "💤 ZZZ…", x: 25, y: 20, rot: -10, color: "#7B61FF", dur: 2.6 }],
    nameTag: { t: 3.0, name: "ALAN", role: "Main character · Mr. Practical", color: "#00C2FF" },
    zooms: [{ t: 3.2, to: 7.6, s: 1.2, ox: 70, oy: 40 }],
  }),
  c({
    src: "t1_wake_b", dur: 9.1, srcIn: 9.4, trans: "zoom", section: 1, music: 0.06,
    lines: [
      ["I can see through time!", 11.99, 13.8],
      ["My heart is beating in Morse code!", 13.8, 16.0],
      ["Why is the stapler talking to me?!", 16.0, 18.11],
    ],
    nameTag: { t: 0.4, name: "GAEL", role: "Main character · Professional napper", color: "#FFD400" },
    sfx: [{ t: 2.4, name: "boom", vol: 0.7 }, { t: 4.3, name: "heartbeat", vol: 0.6, dur: 2.3 }],
    shakes: [{ t: 2.5, to: 3.1, amp: 14 }, { t: 4.4, to: 6.6, amp: 5 }],
    zooms: [{ t: 2.5, to: 9.1, s: 1.25, ox: 40, oy: 35 }],
    stickers: [
      { t: 2.6, text: "🔮", x: 78, y: 25, size: 150, dur: 1.8 },
      { t: 4.5, text: "💓 · — · · —", x: 76, y: 28, rot: 6, color: "#FF3D7F", dur: 2.0 },
      { t: 6.7, text: "📎❓", x: 78, y: 26, size: 130, dur: 2.2 },
    ],
  }),
  c({
    src: "t1_replay", dur: 4.8, srcIn: 11.9, speed: 0.7, trans: "glitch", section: 1, music: 0.05, replay: true,
    lines: [["I can see through time!", 11.99, 13.8], ["My heart is beating in Morse code!", 13.8, 15.2]],
    sfx: [{ t: 0, name: "record_rewind", vol: 0.5, dur: 1.2 }],
    zooms: [{ t: 0, to: 4.8, s: 1.45, ox: 35, oy: 32 }],
  }),
  c({
    src: "t1_alex", dur: 15.4, srcIn: 2.55, trans: "whip", section: 1, music: 0.08,
    lines: [
      ["Classic Gael.", 2.94, 3.82],
      ["Pulling an all-nighter feels productive…", 4.02, 8.36],
      ["…until your brain crashes like an old laptop.", 8.36, 11.4],
      ["Sleep isn't laziness—", 12.31, 13.96],
      ["it's how your brain saves your progress.", 14.62, 17.67],
    ],
    nameTag: { t: 0.5, name: "ALEX", role: "Main character · Your guide (allegedly)", color: "#FF3D7F" },
    stickers: [
      { t: 6.5, text: "🪫 LOW BATTERY", x: 76, y: 24, rot: 6, color: "#FF3D3D", sfx: "buzzer" },
      { t: 8.9, text: "💻💥", x: 80, y: 50, size: 140, dur: 1.8, sfx: "glitch" },
    ],
    progress: { t: 12.1, to: 15.4, label: "💾 SAVING PROGRESS…" },
    zooms: [{ t: 0, to: 1.4, s: 1.15 }, { t: 6.0, to: 9.0, s: 1.2, ox: 45, oy: 35 }],
  }),
  c({
    src: "t1_nicole", dur: 7.6, srcIn: 0.0, trans: "spin", section: 1, music: 0.06,
    lines: [["I slept… two hours…", 3.9, 5.5], ["…and I forgot my own name.", 5.5, 7.55]],
    sfx: [{ t: 0.2, name: "tick", vol: 0.35, dur: 2.6 }, { t: 2.95, name: "bonk", vol: 0.6 }],
    stickers: [
      { t: 0.5, text: "🐢 SLOW MOTION MODE", x: 72, y: 18, rot: 4, color: "#00C2FF", dur: 2.4 },
      { t: 4.2, text: "ONLY 2 HRS OF SLEEP 😵", x: 74, y: 30, rot: -5, color: "#FF7A00", sfx: "pop1" },
      { t: 6.0, text: "NAME.EXE NOT FOUND", x: 26, y: 24, rot: 4, color: "#FF3D3D", sfx: "buzzer" },
    ],
    zooms: [{ t: 3.6, to: 7.6, s: 1.3, ox: 45, oy: 30 }],
  }),
  c({
    src: "t1_alan", dur: 18.4, srcIn: 0.0, trans: "whip", section: 1, music: 0.07,
    lines: [
      ["Tip: set a wind-down alarm,", 0.18, 4.14],
      ["put your phone away thirty minutes before bed,", 4.47, 6.76],
      ["and try to get seven to eight hours of sleep.", 7.96, 11.98],
      ["And if you drink coffee,", 12.63, 13.93],
      ["stop in the afternoon", 14.26, 15.91],
      ["so you can actually sleep tonight.", 16.02, 18.12],
    ],
    checklist: {
      title: "SLEEP CHECKLIST",
      left: true,
      items: [
        { t: 1.6, text: "⏰ Wind-down alarm" },
        { t: 4.6, text: "📵 Phone away 30 min before bed" },
        { t: 8.6, text: "😴 7–8 hours of sleep" },
        { t: 13.6, text: "☕ Stop coffee by mid-afternoon" },
      ],
    },
    zooms: [{ t: 0, to: 18.4, s: 1.08, ox: 50, oy: 40 }],
  }),
  c({
    src: "t1_gael", dur: 3.3, srcIn: 1.9, trans: "zoom", section: 1, music: 0.08,
    lines: [["Okay, fine.", 2.49, 3.4], ["Sleep first, panic second.", 3.4, 4.84]],
    sfx: [{ t: 2.4, name: "crowd_laugh", vol: 0.35, dur: 2.6 }],
    freezeEnd: 1.2, freezeLabel: "WISE WORDS 🧘",
    zooms: [{ t: 1.4, to: 3.3, s: 1.2, ox: 50, oy: 35 }],
  }),
  k({ type: "fact", dur: 7, trans: "slide", section: 1, data: { tip: 0, text: "While you sleep, your brain files away what you studied — and clears out the junk from the day.", emoji: "🧠" } }),
  k({ type: "recap", dur: 7, trans: "glitch", section: 1, data: { tip: 0, items: ["😴 Aim for 7–8 hours", "📵 Phone away 30 min before bed", "⏰ Set a wind-down alarm", "☕ No coffee late in the day"] } }),

  // ───────────────────────── TIP 2 ─────────────────────────
  k({ type: "tip", dur: 4.5, trans: "zoom", section: 2, data: { tip: 1 } }),
  c({
    src: "t2_mafer", dur: 9.0, srcIn: 0.0, trans: "whip", section: 2, music: 0.08,
    lines: [["Hey guys! Ready for the afternoon classes?", 2.04, 7.5], ["YES!", 7.9, 8.92]],
    nameTag: { t: 1.0, name: "MAFER", role: "Extra · Hydration queen", color: "#7CFF4F" },
    stickers: [{ t: 1.4, text: "💧", x: 80, y: 45, size: 120, dur: 2.0, sfx: "pop1" }],
  }),
  c({
    src: "t2_gael", dur: 4.2, srcIn: 0.35, trans: "glitch", section: 2, music: 0.08,
    lines: [["Ready! I'm on the all-sugar…", 0.66, 2.6], ["…zero-water diet!", 2.8, 4.23]],
    stickers: [
      { t: 0.6, text: "🍭🍟🥤", x: 74, y: 24, size: 110, dur: 3.4, sfx: "pop2" },
    ],
    freezeEnd: 1.6, freezeLabel: "❌ BAD IDEA",
    sfx: [{ t: 4.2, name: "scratch", vol: 0.8 }],
    zooms: [{ t: 2.6, to: 4.2, s: 1.25, ox: 45, oy: 35 }],
  }),
  c({
    src: "t2_alex", dur: 14.0, srcIn: 0.1, trans: "zoom", section: 2, music: 0.08,
    lines: [
      ["Bad move.", 0.31, 0.94],
      ["Skipping meals or living on snacks", 1.75, 4.94],
      ["makes your energy", 5.62, 7.4],
      ["spike and drop faster than your grades", 8.82, 11.72],
      ["when you don't study.", 12.44, 13.77],
    ],
    sfx: [{ t: 0.1, name: "buzzer", vol: 0.5 }],
    graph: { t: 5.2, to: 12.6 },
    stickers: [{ t: 12.3, text: "📉 F-", x: 76, y: 24, rot: 8, color: "#FF3D3D", sfx: "boom", size: 110 }],
    zooms: [{ t: 0.1, to: 1.0, s: 1.3, ox: 50, oy: 35 }],
  }),
  c({
    src: "t2_alan", dur: 13.5, srcIn: 0.35, trans: "whip", section: 2, music: 0.07,
    lines: [
      ["You don't need a complicated diet at university.", 0.66, 3.82],
      ["Just aim for balanced meals: some protein,", 4.12, 7.02],
      ["complex carbs,", 7.16, 8.26],
      ["fruits or veggies—", 8.54, 9.7],
      ["and keep a reusable water bottle with you.", 10.07, 13.58],
    ],
    checklist: {
      title: "BALANCED PLATE",
      items: [
        { t: 5.6, text: "🍗 Protein" },
        { t: 6.9, text: "🍠 Complex carbs" },
        { t: 8.3, text: "🍎 Fruits or veggies" },
        { t: 10.2, text: "💧 Reusable water bottle" },
      ],
    },
  }),
  c({
    src: "t2_mafer2", dur: 7.2, srcIn: 0.7, trans: "slide", section: 2, music: 0.07,
    lines: [["Drink water, kids.", 1.02, 2.6], ["Even the mop works…", 2.6, 4.9], ["…better when it's wet.", 5.4, 7.62]],
    stickers: [{ t: 0.4, text: "👍💧", x: 22, y: 25, size: 120, dur: 2.4, sfx: "ding" }],
    sfx: [{ t: 1.0, name: "slurp", vol: 0.35 }],
  }),
  c({
    src: "t2_replay", dur: 3.8, srcIn: 4.9, speed: 0.75, trans: "glitch", section: 2, music: 0.05, replay: true,
    lines: [["…better when it's wet.", 5.4, 7.62]],
    sfx: [{ t: 0, name: "record_rewind", vol: 0.5, dur: 1.2 }],
    stickers: [{ t: 1.4, text: "🧽 DEEP.", x: 75, y: 25, rot: -6, color: "#00C2FF", sfx: "boom" }],
    zooms: [{ t: 0, to: 3.8, s: 1.35, ox: 50, oy: 30 }],
  }),
  c({
    src: "t2_water", dur: 4.4, srcIn: 0.0, trans: "whip", section: 2, music: 0.08,
    lines: [["Alright, alright.", 0.31, 1.77], ["Water is officially cool now.", 2.04, 4.04]],
    stickers: [{ t: 2.2, text: "😎💧 COOL", x: 74, y: 26, rot: 6, color: "#00C2FF", sfx: "sparkle" }],
  }),
  k({ type: "fact", dur: 7, trans: "slide", section: 2, data: { tip: 1, text: "Even mild dehydration can make it harder to focus and make you feel tired.", emoji: "💧" } }),
  k({ type: "recap", dur: 7, trans: "glitch", section: 2, data: { tip: 1, items: ["🍗 Protein + 🍠 complex carbs", "🍎 Fruits or veggies", "💧 Carry a water bottle", "🍭 Snacks are NOT meals"] } }),

  // ───────────────────────── TIP 3 ─────────────────────────
  k({ type: "tip", dur: 4.5, trans: "zoom", section: 3, data: { tip: 2 } }),
  c({
    src: "t3_fer", dur: 8.1, srcIn: 0.3, trans: "whip", section: 3, music: 0.06,
    lines: [["Midterms, group projects, presentations…", 0.6, 4.2], ["I feel like my head is going to explode!", 4.2, 7.43]],
    nameTag: { t: 0.3, name: "FER", role: "Extra · Stressed beyond repair", color: "#FF7A00" },
    sfx: [{ t: 0.5, name: "heartbeat", vol: 0.5, dur: 5.6 }, { t: 6.6, name: "boom", vol: 0.8 }],
    stickers: [
      { t: 1.0, text: "📝 MIDTERMS", x: 75, y: 18, rot: 6, color: "#FF3D7F", sfx: "pop1", dur: 5.6 },
      { t: 2.0, text: "👥 GROUP PROJECTS", x: 77, y: 32, rot: -4, color: "#00C2FF", sfx: "pop1", dur: 4.6 },
      { t: 3.0, text: "🎤 PRESENTATIONS", x: 74, y: 46, rot: 5, color: "#7B61FF", sfx: "pop1", dur: 3.6 },
      { t: 6.6, text: "🤯💥", x: 78, y: 55, size: 220, dur: 1.5 },
    ],
    shakes: [{ t: 6.6, to: 7.6, amp: 18 }],
    redFlash: 6.6,
    zooms: [{ t: 4.2, to: 8.1, s: 1.3, ox: 50, oy: 30 }],
  }),
  c({
    src: "t3_replay", dur: 3.6, srcIn: 5.8, speed: 0.7, trans: "glitch", section: 3, music: 0.05, replay: true,
    lines: [["…going to EXPLODE!", 6.01, 7.43]],
    sfx: [{ t: 0, name: "record_rewind", vol: 0.5, dur: 1.2 }, { t: 1.2, name: "boom", vol: 0.6 }],
    zooms: [{ t: 0, to: 3.6, s: 1.4, ox: 50, oy: 25 }],
    shakes: [{ t: 1.2, to: 2.0, amp: 12 }],
  }),
  c({
    src: "t3_nicole", dur: 7.3, srcIn: 0.45, trans: "whip", section: 3, music: 0.07,
    lines: [["Stress is part of university life, people.", 0.86, 4.07], ["Ignoring it doesn't make it disappear.", 4.44, 7.43]],
    nameTag: { t: 0.4, name: "NICOLE", role: "Extra · Brutally honest", color: "#FF3D7F" },
    stickers: [{ t: 4.9, text: "🙈 ≠ SOLUTION", x: 76, y: 22, rot: 6, color: "#FFD400", sfx: "pop2" }],
  }),
  c({
    src: "t3_alex_a", dur: 6.0, srcIn: 0.3, trans: "zoom", section: 3, music: 0.07,
    lines: [["When stress hits, don't bottle it up.", 0.63, 2.4], ["Break big tasks into small steps,", 2.8, 4.39], ["take a five-minute reset,", 4.92, 6.02]],
    checklist: {
      title: "STRESS PLAN",
      items: [
        { t: 2.9, text: "🧩 Small steps" },
        { t: 4.9, text: "⏸️ 5-minute reset" },
      ],
    },
  }),
  c({
    src: "t3_alex_b", dur: 5.4, srcIn: 9.35, trans: "cut", section: 3, music: 0.07,
    lines: [["and talk", 9.62, 11.5], ["to someone", 12.06, 12.94], ["you trust.", 13.75, 14.34]],
    checklist: {
      title: "STRESS PLAN",
      items: [
        { t: 0, text: "🧩 Small steps" },
        { t: 0, text: "⏸️ 5-minute reset" },
        { t: 1.0, text: "🗣️ Talk to someone you trust" },
      ],
    },
    stickers: [{ t: 4.3, text: "👨‍👩‍👧 friends · family · counseling", x: 36, y: 20, rot: -3, color: "#7CFF4F", sfx: "pop1" }],
    zooms: [{ t: 0, to: 5.4, s: 1.12, ox: 40, oy: 35 }],
  }),
  c({
    src: "t3_alan", dur: 13.8, srcIn: 0.55, trans: "whip", section: 3, music: 0.06,
    lines: [
      ["Try the box breathing method when you feel overwhelmed:", 0.92, 5.6],
      ["inhale for four seconds, hold for four,", 5.6, 8.4],
      ["exhale for four, hold for four.", 8.4, 11.23],
      ["Let's do one quick round.", 11.32, 13.99],
    ],
    stickers: [{ t: 5.2, text: "📦 4 · 4 · 4 · 4", x: 75, y: 22, rot: 5, color: "#00C2FF", sfx: "pop1", dur: 6.5 }],
  }),
  k({ type: "breathing", dur: 18, trans: "zoom", section: 3, bg: "t3_gael", bgAt: 0.5 }),
  c({
    src: "t3_gael", dur: 5.3, srcIn: 0.0, trans: "flash", section: 3, music: 0.07,
    lines: [["Okay…", 2.42, 3.1], ["that actually felt nice.", 3.1, 4.71]],
    sfx: [{ t: 4.4, name: "crowd_aww", vol: 0.3, dur: 2.0 }, { t: 2.4, name: "sparkle", vol: 0.4 }],
    stickers: [{ t: 3.2, text: "✨ ZEN MODE: ON", x: 74, y: 22, rot: -5, color: "#7CFF4F" }],
  }),
  k({ type: "fact", dur: 7, trans: "slide", section: 3, data: { tip: 2, text: "Slow, controlled breathing tells your body it's safe, which helps calm your stress response.", emoji: "🌬️" } }),
  k({ type: "recap", dur: 7, trans: "glitch", section: 3, data: { tip: 2, items: ["🧩 Break big tasks into small steps", "⏸️ Take 5-minute resets", "🗣️ Talk to someone you trust", "📦 Box breathing: 4-4-4-4"] } }),

  // ───────────────────────── TIP 4 ─────────────────────────
  k({ type: "tip", dur: 4.5, trans: "zoom", section: 4, data: { tip: 3 } }),
  c({
    src: "t4_a", dur: 10.9, srcIn: 0.3, trans: "whip", section: 4, music: 0.07,
    lines: [
      ["Sitting for hours", 0.63, 2.18],
      ["stiffens your back and neck,", 2.58, 4.9],
      ["and sharing tight classrooms with dozens of people", 4.9, 8.9],
      ["means germs travel fast.", 8.9, 10.92],
    ],
    stickers: [
      { t: 2.6, text: "🦴 STIFF NECK", x: 24, y: 22, rot: -6, color: "#FF7A00", sfx: "pop1" },
      { t: 8.9, text: "🦠🦠🦠", x: 50, y: 30, size: 130, dur: 2.0, sfx: "sneeze" },
    ],
    zooms: [{ t: 8.8, to: 10.9, s: 1.2, ox: 50, oy: 35 }],
  }),
  c({
    src: "t4_b", dur: 9.2, srcIn: 12.4, trans: "zoom", section: 4, music: 0.07,
    lines: [
      ["Stand up between classes,", 12.7, 14.6],
      ["stretch your shoulders and back,", 14.6, 17.0],
      ["and go for a short walk outside if you can.", 17.34, 21.32],
    ],
    checklist: {
      title: "MOVE IT!",
      items: [
        { t: 0.5, text: "🧍 Stand up between classes" },
        { t: 2.3, text: "🙆 Stretch shoulders & back" },
        { t: 5.0, text: "🚶 Short walk outside" },
      ],
    },
  }),
  c({
    src: "t4_c", dur: 19.8, srcIn: 26.75, trans: "whip", section: 4, music: 0.07,
    lines: [
      ["And wash your hands", 27.06, 28.9],
      ["or use sanitizer—", 29.27, 31.37],
      ["especially before eating", 31.86, 34.0],
      ["and after touching shared desks or doorknobs.", 34.0, 38.7],
      ["Nobody wants to spend finals week", 39.38, 43.24],
      ["with a fever.", 44.06, 46.12],
    ],
    stickers: [
      { t: 0.6, text: "🧼 WASH", x: 22, y: 20, rot: -6, color: "#00C2FF", sfx: "pop1" },
      { t: 2.7, text: "🧴 SANITIZE", x: 78, y: 20, rot: 6, color: "#7CFF4F", sfx: "pop1" },
      { t: 8.0, text: "🚪🦠 DOORKNOBS = GERM PARTY", x: 50, y: 18, rot: -3, color: "#FF3D3D", sfx: "buzzer", dur: 3.0 },
      { t: 17.5, text: "🤒", x: 78, y: 30, size: 160, dur: 2.2, sfx: "sneeze" },
    ],
    zooms: [{ t: 12.4, to: 19.8, s: 1.15, ox: 50, oy: 35 }],
  }),
  k({ type: "fact", dur: 7, trans: "slide", section: 4, data: { tip: 3, text: "Wash your hands for at least 20 seconds — that's singing \"Happy Birthday\" twice!", emoji: "🎂" } }),
  k({ type: "recap", dur: 7, trans: "glitch", section: 4, data: { tip: 3, items: ["🧍 Stand up between classes", "🙆 Stretch shoulders & back", "🚶 Walk outside", "🧼 Wash hands / use sanitizer"] } }),

  // ───────────────────────── QUIZ + OUTRO ─────────────────────────
  k({ type: "quizIntro", dur: 3.5, trans: "spin", section: 5 }),
  k({ type: "quiz", dur: 8, trans: "slide", section: 5, data: { q: "How many hours of sleep should you aim for?", a: ["2–3 hours", "7–8 hours", "Sleep is for the weak"], ok: 1 } }),
  k({ type: "quiz", dur: 8, trans: "slide", section: 5, data: { q: "The \"all-sugar, zero-water\" diet is…", a: ["Genius", "A terrible idea", "Gael's favorite"], ok: 1, note: "(C is also true 😅)" } }),
  k({ type: "quiz", dur: 8, trans: "slide", section: 5, data: { q: "Box breathing means…", a: ["4-4-4-4 seconds", "Breathing inside a box", "Holding your breath until finals"], ok: 0 } }),
  c({
    src: "out_a", dur: 15.7, srcIn: 0.3, trans: "zoom", section: 5, music: 0.1,
    lines: [
      ["Sleep well,", 0.66, 1.67],
      ["eat balanced meals,", 2.58, 4.71],
      ["drink water,", 5.05, 5.93],
      ["manage your stress before it manages you,", 7.0, 10.06],
      ["and move your body!", 12.79, 13.7],
      ["Take care…", 14.33, 15.66],
    ],
    stickers: [
      { t: 0.7, text: "😴", x: 12, y: 30, size: 110, dur: 14.6, sfx: "pop1" },
      { t: 2.6, text: "🥗", x: 12, y: 50, size: 110, dur: 12.7, sfx: "pop1" },
      { t: 5.1, text: "💧", x: 88, y: 30, size: 110, dur: 10.2, sfx: "pop1" },
      { t: 7.1, text: "🧠", x: 88, y: 50, size: 110, dur: 8.2, sfx: "pop1" },
      { t: 12.8, text: "🏃", x: 50, y: 18, size: 110, dur: 2.5, sfx: "pop1" },
    ],
  }),
  c({
    src: "out_b", dur: 4.7, srcIn: 18.3, trans: "cut", section: 5, music: 0.1,
    lines: [["…and…", 18.58, 19.37], ["see you next time!", 20.73, 22.47]],
    stickers: [{ t: 0.3, text: "🏃‍♂️ UNI = MARATHON, NOT A SPRINT", x: 50, y: 16, rot: -2, color: "#FFD400", dur: 4.2, sfx: "pop1" }],
  }),
  c({
    src: "out_five", dur: 6.3, srcIn: 0.0, trans: "whip", section: 5, music: 0.12,
    lines: [["Give me five, guys!", 0.06, 2.2], ["Enjoy the university!", 2.2, 4.6], ["YAY!", 4.6, 6.14]],
    sfx: [{ t: 3.4, name: "camera", vol: 0.6 }, { t: 4.6, name: "crowd_aww", vol: 0.35 }],
    stickers: [{ t: 3.3, text: "🙌", x: 50, y: 30, size: 200, dur: 1.6 }],
    freezeEnd: 1.5, freezeLabel: "SQUAD 🫶",
  }),
  k({ type: "end", dur: 7, trans: "flash", section: 5 }),

  // ───────────────────────── BLOOPERS ─────────────────────────
  k({ type: "bloopers", dur: 2.5, trans: "glitch", section: 6 }),
  c({ src: "bl_1", dur: 5.5, srcIn: 0, trans: "whip", section: 6, music: 0.12, bloop: true }),
  c({ src: "bl_2", dur: 2.2, srcIn: 0, trans: "glitch", section: 6, music: 0.12, bloop: true }),
  c({ src: "bl_3", dur: 1.2, srcIn: 0, trans: "whip", section: 6, music: 0.12, bloop: true }),
  c({ src: "bl_5", dur: 1.2, srcIn: 0, trans: "zoom", section: 6, music: 0.12, bloop: true }),
  c({ src: "bl_6", dur: 1.52, srcIn: 0, trans: "glitch", section: 6, music: 0.12, bloop: true }),
  c({ src: "bl_4", dur: 1.32, srcIn: 0, trans: "spin", section: 6, music: 0.12, bloop: true }),
  k({ type: "credits", dur: 9, trans: "flash", section: 6 }),
];

export const FPS = 30;

export const itemFrames = (it: Item) =>
  Math.round((it.dur + (it.kind === "clip" ? it.freezeEnd ?? 0 : 0)) * FPS);

export const TIMELINE = (() => {
  let f = 0;
  return ITEMS.map((it) => {
    const from = f;
    const len = itemFrames(it);
    f += len;
    return { it, from, len };
  });
})();

export const TOTAL = TIMELINE.reduce((a, b) => a + b.len, 0);
