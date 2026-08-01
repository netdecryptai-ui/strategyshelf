import React, { useState, useMemo, useCallback, useEffect } from "react";
import {
  Search,
  Lock,
  X,
  BookOpen,
  Sparkles,
  PenLine,
  Target,
  ShieldAlert,
  Crosshair,
  Bookmark,
  Calculator,
  Shuffle,
  CheckSquare,
  HelpCircle,
  ChevronRight,
  Play,
  RotateCcw,
  Clock,
  TrendingUp,
} from "lucide-react";

/* ----------------------------------------------------------------------
   StrategyShelf — a trading-strategy library rendered as a hand-inked
   architectural blueprint / private drafting journal.
   Enhanced with:
   - Interactive 4-Step Execution Field Manual
   - Step-by-Step Animated Chart Simulation
   - Live Position & Risk Calculator
   - Interactive Confluence Checklist & Probability Score
   - Blueprint Roulette (Random Strategy Picker)
------------------------------------------------------------------------*/

function seedFrom(n) {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}
function pick(seed, arr) {
  return arr[Math.floor(seedFrom(seed) * arr.length)];
}
function getGeometry(id) {
  return {
    h: 170 + Math.floor(seedFrom(id) * 95),
    w: 46 + Math.floor(seedFrom(id + 500) * 22),
    rot: (seedFrom(id + 900) - 0.5) * 6,
  };
}

const RADII = [
  "255px 15px 225px 15px / 15px 225px 15px 255px",
  "225px 12px 255px 20px / 20px 255px 12px 225px",
  "12px 240px 18px 250px / 250px 18px 240px 12px",
  "240px 20px 12px 235px / 18px 235px 20px 240px",
];

const VOLUMES = {
  1: { name: "VOL. I", label: "FOUNDATION", tier: "FREE", desc: "Open outline, gold leaf seal" },
  2: { name: "VOL. II", label: "ORDER FLOW", tier: "PREMIUM", desc: "Pencil-lead shading, hand padlock" },
  3: { name: "VOL. III", label: "MACRO EDGE", tier: "PREMIUM", desc: "Cross-hatched, sealed" },
  4: { name: "VOL. IV", label: "MASTERCLASS", tier: "PREMIUM", desc: "Charcoal spine, sealed" },
};

const FOUNDATION = [
  {
    code: "LND",
    title: "LND OPEN",
    full: "The London Open Stop-Hunt",
    timeframe: "1M – 15M",
    session: "London (02:00 – 05:00 EST)",
    rrRatio: "1:3.5",
    entry: "Wait for a liquidity sweep of the Asian-range high/low within the first 45m of London.",
    stop: "6-10 pips beyond the wick that swept liquidity — invalidation, not padding.",
    tp: "Opposing daily FVG or the prior session's equal highs/lows (EQL/EQH).",
    checklist: [
      "Asian session high/low clearly defined",
      "Sweep occurs within London Kill Zone window",
      "1m/5m displacement candle leaves fresh Fair Value Gap",
      "Target opposing liquidity or major daily FVG",
    ],
  },
  {
    code: "SMT",
    title: "SMT FLOW",
    full: "HTF SMT Divergence",
    timeframe: "15M – 4H",
    session: "London & NY Open",
    rrRatio: "1:4.0",
    entry: "Compare correlated pairs (ES/NQ, EURUSD/GBPUSD) — enter on the divergent failure swing.",
    stop: "Beyond the divergent swing point on the weaker-correlated instrument.",
    tp: "First HTF imbalance in the direction of the confirmed divergence.",
    checklist: [
      "Instrument A makes Higher High, Instrument B fails to make Higher High",
      "Divergence occurs at a key HTF Point of Interest (POI)",
      "Market structure shift confirmed on lower timeframe",
      "Risk-to-reward ratio exceeds 1:3",
    ],
  },
  {
    code: "TRTL",
    title: "TRTL SOUP",
    full: "Turtle Soup Liquidity Raid",
    timeframe: "5M – 1H",
    session: "London & NY Session",
    rrRatio: "1:3.0",
    entry: "Fade a false breakout of a 20-period high/low with a sharp rejection candle.",
    stop: "1 tick beyond the false-breakout wick.",
    tp: "Mid-range mean, scaled at 50% and 100% of the prior range.",
    checklist: [
      "20-period key high or low raided",
      "Immediate rejection wick with high volume",
      "Close back inside the prior consolidation range",
      "Clear pathway to range midpoint target",
    ],
  },
  {
    code: "FVG",
    title: "FVG GAP",
    full: "Fair Value Gap Fill",
    timeframe: "1M – 15M",
    session: "NY Open (07:00 – 11:00 EST)",
    rrRatio: "1:3.2",
    entry: "Enter on a 50% retrace into a fresh displacement-leg fair value gap.",
    stop: "Full width of the gap, opposite side.",
    tp: "Next untested liquidity pool or 2R, whichever prints first.",
    checklist: [
      "3-candle imbalance with clean space between Candle 1 and 3",
      "Displacement movement displaced market structure",
      "Limit order set at 50% (consequent encroachment)",
      "HTF bias aligns with gap direction",
    ],
  },
  {
    code: "ORB",
    title: "OPEN RANGE",
    full: "Opening Range Breakout",
    timeframe: "5M – 15M",
    session: "NY Equities Open (09:30 – 10:30 EST)",
    rrRatio: "1:2.5",
    entry: "Mark the first 15m range; enter on a displaced close beyond it with volume.",
    stop: "Midpoint of the opening range.",
    tp: "1.5x the range height, trailed behind structure.",
    checklist: [
      "First 15-minute high and low marked precisely",
      "Clean candle body close outside the opening range",
      "Volume expansion on breakout candle",
      "Trailing stop strategy prepared",
    ],
  },
  {
    code: "PDH",
    title: "PDH/PDL",
    full: "Prior Day High/Low Reaction",
    timeframe: "15M – 1H",
    session: "London & NY Open",
    rrRatio: "1:3.0",
    entry: "Enter on rejection wicks at the prior day's high or low during the first hour.",
    stop: "Just beyond the reaction wick's extreme.",
    tp: "VWAP or the day's opening price.",
    checklist: [
      "Prior Day High or Low marked on daily chart",
      "Liquidity raid with sharp lower timeframe rejection",
      "Displacement back toward daily VWAP",
      "Clear invalidation level defined",
    ],
  },
  {
    code: "IFVG",
    title: "INVRT FVG",
    full: "Inverted Fair Value Gap Flip",
    timeframe: "1M – 5M",
    session: "London & NY Session",
    rrRatio: "1:3.8",
    entry: "Wait for price to close through an FVG, then retest it as flipped support/resistance.",
    stop: "Opposite edge of the flipped gap.",
    tp: "Next daily imbalance in the new directional bias.",
    checklist: [
      "Prior FVG failed to hold and was invalidated by candle close",
      "Price returns to retest the backside of the failed gap",
      "Higher timeframe bias confirms directional flip",
      "First target aligns with unvisited liquidity",
    ],
  },
  {
    code: "3BAR",
    title: "3-BAR PLAY",
    full: "Three-Bar Reversal Pattern",
    timeframe: "5M – 15M",
    session: "Any Liquidity Window",
    rrRatio: "1:2.8",
    entry: "Enter on the third bar's close after two failed continuation attempts.",
    stop: "Beyond the extreme of the three-bar sequence.",
    tp: "Fixed 2R with a runner trailed on the 20 EMA.",
    checklist: [
      "Bar 1: Strong directional expansion bar",
      "Bar 2: Small body rest bar within Bar 1's upper range",
      "Bar 3: Breakout bar taking out Bar 2's high/low",
      "Strict invalidation beyond Bar 1/2 extreme",
    ],
  },
  {
    code: "ASIA",
    title: "ASIA RANGE",
    full: "Asian Session Range Fade",
    timeframe: "15M",
    session: "Pre-London (01:00 – 03:00 EST)",
    rrRatio: "1:2.5",
    entry: "Fade the edges of the Asian range once it's held for 3+ hours.",
    stop: "10-15 pips beyond the tested range edge.",
    tp: "Opposite edge of the Asian range.",
    checklist: [
      "Asian session range consolidated < 30 pips",
      "Tested edge twice without displacement",
      "Rejection candle pattern on 15m chart",
      "Take profit placed at opposite Asian boundary",
    ],
  },
  {
    code: "GAPF",
    title: "GAP FILL",
    full: "Weekly Open Gap Fill",
    timeframe: "1H – 4H",
    session: "Monday Open",
    rrRatio: "1:3.5",
    entry: "Enter in the direction of an unfilled weekly gap on the Monday retrace.",
    stop: "Beyond Friday's close.",
    tp: "Full gap fill, scaled out in thirds.",
    checklist: [
      "Unfilled gap exists between Friday close and Sunday open",
      "Price begins retrace toward gap origin on Monday morning",
      "Confluence with 4H EMA or FVG level",
      "Scale out 50% at gap midpoint, 50% at full fill",
    ],
  },
];

const ORDER_FLOW_POOL = [
  ["ORD", "ORDER BLK", "Institutional Order Block Mapping"],
  ["IMB", "IMBALANCE", "Price Imbalance Rebalancing"],
  ["BOS", "BREAK STRC", "Break of Structure Confirmation"],
  ["CHOCH", "CHANGE CHR", "Change of Character Reversal"],
  ["MSS", "MKT STRC SH", "Market Structure Shift Timing"],
  ["LIQ", "LIQ POOLS", "Mapping Resting Liquidity Pools"],
  ["ABS", "ABSORPTION", "Volume Absorption at Extremes"],
  ["DELTA", "DELTA FLIP", "Order Flow Delta Divergence"],
  ["SWEEP", "SWEEP TRAP", "Engineered Liquidity Sweep Traps"],
  ["POI", "POINT INT", "High-Probability Points of Interest"],
  ["REBAL", "REBALANCE", "Institutional Rebalancing Windows"],
  ["ACC", "ACCUM RNG", "Accumulation Range Identification"],
  ["DIST", "DIST RNG", "Distribution Range Identification"],
  ["VOID", "PRICE VOID", "Trading Through Price Voids"],
];

const MACRO_POOL = [
  ["DXY", "DXY CORR", "Dollar Index Correlation Edge"],
  ["NEWS", "NEWS SPIKE", "High Impact News Spike Fade"],
  ["SESN", "SESSION OP", "Session Open Range Macro"],
  ["RATE", "RATE DECIS", "Central Bank Rate Decision Play"],
  ["BOND", "BOND YIELD", "Yield Curve Correlation Signals"],
  ["COT", "COT REPORT", "Commitment of Traders Positioning"],
  ["SEAS", "SEASONALITY", "Seasonal Tendency Overlays"],
  ["INTM", "INTERMKT", "Intermarket Divergence Mapping"],
  ["CPI", "CPI REACT", "Inflation Print Reaction Windows"],
  ["OPEX", "OPEX FLOW", "Options Expiry Flow Effects"],
  ["FOMC", "FOMC DRIFT", "FOMC Pre-Announcement Drift"],
  ["CARRY", "CARRY TRD", "Carry Trade Unwind Signals"],
  ["RISK", "RISK ON/OFF", "Risk Sentiment Rotation Reading"],
  ["GEO", "GEO EVENT", "Geopolitical Shock Positioning"],
];

const MASTER_POOL = [
  ["WYCK", "WYCKOFF", "Wyckoff Accumulation Schematic"],
  ["COMP", "COMPOSITE", "Composite Man Masterclass"],
  ["ELL", "ELLIOTT WV", "Elliott Wave Impulse Mapping"],
  ["HARM", "HARMONICS", "Harmonic Pattern Precision Entries"],
  ["VSA", "VOL SPRD A", "Volume Spread Analysis Mastery"],
  ["FRACT", "FRACTAL SY", "Fractal Market Structure Synthesis"],
  ["ALGO", "ALGO FOOT", "Reading Algorithmic Footprints"],
  ["PORT", "PORTFOLIO", "Multi-Strategy Portfolio Construction"],
  ["PSYCH", "TRADE PSYC", "Execution Psychology Under Size"],
  ["BLACK", "BLACK BOOK", "The Complete Field Journal"],
  ["RISK2", "RISK ENGIN", "Position Sizing & Risk Engine"],
  ["LEGACY", "LEGACY ED", "The Legacy Edition Compendium"],
];

const HIDDEN_TEMPLATES = [
  ["Marking the true signal vs. decoy setups", "Multi-timeframe confluence scoring", "Layered entries across nested confirmations"],
  ["The trap variant that fakes most retail traders out", "Confirmation checklist before committing size", "When this edge decays and when it doesn't"],
  ["Reading the underlying flow behind the pattern", "Sizing rules for high-volatility windows", "A worked, annotated case study set"],
];

function buildVolume(pool, volNum, startId) {
  return pool.map(([code, title, full], i) => {
    const id = startId + i;
    return {
      id,
      code,
      idx: String(id).padStart(2, "0"),
      title,
      full,
      vol: volNum,
      tier: "PREMIUM",
      hidden: HIDDEN_TEMPLATES[i % HIDDEN_TEMPLATES.length],
    };
  });
}

const foundationBooks = FOUNDATION.map((b, i) => ({
  id: i + 1,
  idx: String(i + 1).padStart(2, "0"),
  code: b.code,
  title: b.title,
  full: b.full,
  vol: 1,
  tier: "FREE",
  entry: b.entry,
  stop: b.stop,
  tp: b.tp,
  timeframe: b.timeframe,
  session: b.session,
  rrRatio: b.rrRatio,
  checklist: b.checklist,
}));

const BOOKS = [
  ...foundationBooks,
  ...buildVolume(ORDER_FLOW_POOL, 2, 11),
  ...buildVolume(MACRO_POOL, 3, 25),
  ...buildVolume(MASTER_POOL, 4, 39),
];

function InkFilters() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <filter id="roughen" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.028" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="roughenSoft" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="3" result="noise2" />
          <feDisplacementMap in="SourceGraphic" in2="noise2" scale="1.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}

function GoldSeal() {
  return (
    <svg viewBox="0 0 40 40" className="w-6 h-6" style={{ filter: "url(#roughenSoft)" }}>
      <circle cx="20" cy="20" r="14" fill="none" stroke="#a8791f" strokeWidth="1.6" />
      <circle cx="20" cy="20" r="9" fill="none" stroke="#a8791f" strokeWidth="1" />
      <path d="M20 8 L22 18 L20 32 L18 18 Z" fill="#c9a227" opacity="0.85" />
      <path d="M8 20 L18 22 L32 20 L18 18 Z" fill="#c9a227" opacity="0.6" />
    </svg>
  );
}

function BookSpine({ book, index, onOpen, bookmarked }) {
  const geo = useMemo(() => getGeometry(book.id), [book.id]);
  const radius = useMemo(() => pick(book.id * 3, RADII), [book.id]);
  const isFree = book.tier === "FREE";

  const spineBg = isFree
    ? "linear-gradient(180deg, #f4ead9 0%, #ede1cb 100%)"
    : "repeating-linear-gradient(115deg, #3a352c 0px, #3a352c 1px, #55503f 1px, #55503f 3px)";

  return (
    <button
      onClick={() => onOpen(book)}
      className="relative group outline-none shrink-0"
      style={{
        width: geo.w,
        height: geo.h,
        transform: `rotate(${geo.rot}deg)`,
        transformOrigin: "bottom center",
        marginLeft: index === 0 ? 0 : -3,
      }}
      aria-label={`Open ${book.full}`}
    >
      <div
        className="relative w-full h-full transition-transform duration-300 ease-out will-change-transform
                   group-hover:-translate-y-4 group-hover:-translate-x-0.5 group-focus-visible:-translate-y-4"
        style={{
          background: spineBg,
          borderRadius: radius,
          border: `2.5px solid ${isFree ? "#2b2620" : "#1c1a15"}`,
          boxShadow: `1.5px 1.5px 0 0 rgba(43,38,32,0.55), -1px 0 0 0 rgba(43,38,32,0.25) inset`,
        }}
      >
        <div
          className="absolute -inset-1 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{ border: "3px solid #ffe066", borderRadius: radius, filter: "url(#roughenSoft)", mixBlendMode: "multiply" }}
        />

        {!isFree && (
          <div
            className="absolute inset-0 rounded-[inherit] pointer-events-none opacity-40"
            style={{
              borderRadius: radius,
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(0,0,0,0.55) 0, rgba(0,0,0,0.55) 1px, transparent 1px, transparent 5px)",
            }}
          />
        )}

        {bookmarked && (
          <div className="absolute -top-1.5 -right-1.5 z-10" style={{ transform: "rotate(8deg)" }}>
            <Bookmark size={14} fill="#8a3b2d" color="#2b2620" strokeWidth={1.5} />
          </div>
        )}

        <div className="relative h-full w-full flex flex-col items-center justify-between py-3 px-1">
          <span className="font-mono text-[9px] tracking-widest" style={{ color: isFree ? "#2b2620" : "#e8dfc9", writingMode: "vertical-rl" }}>
            {book.idx} / {book.code}
          </span>
          <span
            className="handwriting text-[13px] leading-tight text-center"
            style={{ writingMode: "vertical-rl", textOrientation: "upright", color: isFree ? "#2b2620" : "#f4ead9", letterSpacing: "0.04em" }}
          >
            {book.title}
          </span>
          <span className="mt-1">
            {isFree ? <GoldSeal /> : <Lock size={14} color="#e8dfc9" strokeWidth={2.2} style={{ transform: "rotate(-3deg)" }} />}
          </span>
        </div>
      </div>
    </button>
  );
}

function Shelf({ volNum, books, onOpen, bookmarks }) {
  const vol = VOLUMES[volNum];
  if (books.length === 0) return null;
  return (
    <div className="mb-14">
      <div className="flex items-baseline gap-3 mb-3 px-1 flex-wrap">
        <span className="handwriting text-2xl" style={{ color: "#2b2620" }}>{vol.name}</span>
        <span className="font-mono text-xs tracking-[0.2em] text-[#5c5445]">— {vol.label}</span>
        <span
          className="font-mono text-[10px] px-2 py-0.5 border border-[#2b2620]/60"
          style={{ borderRadius: "12px 3px 12px 3px", color: vol.tier === "FREE" ? "#6a7d4f" : "#8a3b2d" }}
        >
          {vol.tier}
        </span>
        <span className="hidden sm:inline font-mono text-[10px] text-[#8a8168] italic">{vol.desc}</span>
        <span className="font-mono text-[10px] text-[#8a8168]">({books.length} vols)</span>
      </div>

      <div className="relative overflow-x-auto" style={{ paddingBottom: 4 }}>
        <div
          className="relative flex items-end px-6 pt-8"
          style={{
            minHeight: 270,
            background:
              "repeating-linear-gradient(45deg, rgba(43,38,32,0.10) 0, rgba(43,38,32,0.10) 1px, transparent 1px, transparent 7px), repeating-linear-gradient(-45deg, rgba(43,38,32,0.10) 0, rgba(43,38,32,0.10) 1px, transparent 1px, transparent 7px), #ece2cc",
            border: "3px solid #2b2620",
            borderBottom: "9px solid #2b2620",
            borderRadius: "6px 20px 4px 24px / 18px 4px 22px 6px",
            boxShadow: "2px 3px 0 0 rgba(43,38,32,0.35)",
          }}
        >
          {books.map((b, i) => (
            <BookSpine key={b.id} book={b} index={i} onOpen={onOpen} bookmarked={bookmarks.has(b.id)} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------ Interactive Animated Chart --------------------------- */
function SketchChart({ seedId, activeStep, setActiveStep }) {
  const candles = useMemo(() => {
    const arr = [];
    let base = 60;
    for (let i = 0; i < 16; i++) {
      const s = seedId * 13 + i * 7;
      const dir = seedFrom(s) > 0.45 ? 1 : -1;
      const body = 6 + seedFrom(s + 1) * 16;
      const wickTop = 2 + seedFrom(s + 2) * 10;
      const wickBot = 2 + seedFrom(s + 3) * 10;
      const open = base;
      const close = base + dir * body;
      arr.push({ x: 14 + i * 19, open, close, wickTop, wickBot });
      base = close + (seedFrom(s + 4) - 0.5) * 6;
    }
    return arr;
  }, [seedId]);

  const stepLabels = [
    "0. Raw Price Structure",
    "1. Session Liquidity Sweep (BSL Raid)",
    "2. Strong Displacement & FVG Formed",
    "3. Retest & Execution to TP Target",
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-[11px] text-[#8a3b2d] font-bold">
          {stepLabels[activeStep]}
        </span>
        <div className="flex gap-1">
          <button
            onClick={() => setActiveStep((prev) => (prev > 0 ? prev - 1 : 3))}
            className="font-mono text-[10px] px-2 py-0.5 bg-[#f4ead9] border border-[#2b2620]"
            style={{ borderRadius: "6px 2px 6px 2px" }}
          >
            ‹ Prev
          </button>
          <button
            onClick={() => setActiveStep((prev) => (prev < 3 ? prev + 1 : 0))}
            className="font-mono text-[10px] px-2 py-0.5 bg-[#2b2620] text-[#f4ead9] border border-[#2b2620]"
            style={{ borderRadius: "2px 6px 2px 6px" }}
          >
            Step {activeStep + 1}/4 ›
          </button>
        </div>
      </div>

      <svg viewBox="0 0 320 220" className="w-full h-auto">
        {[0, 1, 2, 3, 4, 5].map((r) => (
          <line key={r} x1="0" y1={20 + r * 32} x2="320" y2={20 + r * 32} stroke="#2b2620" strokeWidth="0.4" opacity="0.25" />
        ))}

        {/* Liquidity Sweep Line */}
        <line
          x1="0"
          y1="46"
          x2="320"
          y2="46"
          stroke={activeStep >= 1 ? "#8a3b2d" : "#2b2620"}
          strokeWidth={activeStep >= 1 ? "1.8" : "0.8"}
          strokeDasharray="5 4"
          style={{ filter: "url(#roughenSoft)" }}
        />
        <text x="4" y="42" className="handwriting" fontSize="11" fill={activeStep >= 1 ? "#8a3b2d" : "#5c5445"}>
          BSL (Buy-Side Liquidity Raid)
        </text>

        {/* FVG Highlight Zone */}
        {activeStep >= 2 && (
          <rect x="140" y="80" width="45" height="35" fill="#c9a227" opacity="0.25" stroke="#a8791f" strokeWidth="1" strokeDasharray="3 2" />
        )}

        <line x1="0" y1="176" x2="320" y2="176" stroke="#8a3b2d" strokeWidth="1.2" strokeDasharray="5 4" style={{ filter: "url(#roughenSoft)" }} />
        <text x="4" y="190" className="handwriting" fontSize="11" fill="#8a3b2d">SSL Target</text>

        <g style={{ filter: "url(#roughenSoft)" }}>
          {candles.map((c, i) => {
            const yTop = 130 - Math.max(c.open, c.close) * 0.9;
            const yBot = 130 - Math.min(c.open, c.close) * 0.9;
            const up = c.close > c.open;
            const isSweepCandle = i === 6;
            const isDisplacement = i === 8 || i === 9;

            let strokeColor = "#2b2620";
            if (activeStep >= 1 && isSweepCandle) strokeColor = "#8a3b2d";
            if (activeStep >= 2 && isDisplacement) strokeColor = "#a8791f";

            return (
              <g key={i}>
                <line x1={c.x} y1={yTop - c.wickTop} x2={c.x} y2={yBot + c.wickBot} stroke={strokeColor} strokeWidth={isSweepCandle && activeStep >= 1 ? "2.2" : "1.4"} />
                <rect x={c.x - 4} y={yTop} width="8" height={Math.max(4, yBot - yTop)} fill={up ? "#f4ead9" : "#2b2620"} stroke={strokeColor} strokeWidth="1.4" />
              </g>
            );
          })}
        </g>

        {/* Entry & TP Marker in Step 3 */}
        {activeStep === 3 && (
          <g>
            <circle cx="160" cy="95" r="4" fill="#6a7d4f" />
            <text x="170" y="98" className="handwriting" fontSize="10" fill="#6a7d4f">ENTRY TRIGGER</text>
            <line x1="160" y1="95" x2="280" y2="170" stroke="#6a7d4f" strokeWidth="1.5" strokeDasharray="4 3" />
            <circle cx="280" cy="170" r="4" fill="#8a3b2d" />
            <text x="250" y="165" className="handwriting" fontSize="10" fill="#8a3b2d">TAKE PROFIT</text>
          </g>
        )}
      </svg>
    </div>
  );
}

/* ---------------- Interactive Position & Risk Calculator ------------------ */
function RiskCalculator() {
  const [balance, setBalance] = useState(10000);
  const [riskPercent, setRiskPercent] = useState(1.0);
  const [stopPips, setStopPips] = useState(10);
  const [pipValue, setPipValue] = useState(10);

  const riskAmount = useMemo(() => (balance * riskPercent) / 100, [balance, riskPercent]);
  const positionSize = useMemo(() => (stopPips > 0 ? (riskAmount / (stopPips * pipValue)).toFixed(2) : 0), [riskAmount, stopPips, pipValue]);
  const targetProfit = useMemo(() => (riskAmount * 3).toFixed(2), [riskAmount]);

  return (
    <div className="mt-5 p-4" style={{ border: "2px dashed #2b2620", borderRadius: "10px 3px 10px 3px", background: "#faf5e8" }}>
      <div className="flex items-center gap-2 mb-3">
        <Calculator size={16} color="#8a3b2d" />
        <span className="font-mono text-[11px] font-bold text-[#8a3b2d] tracking-wider">LIVE POSITION & RISK CALCULATOR</span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3 font-mono text-[11px]">
        <div>
          <label className="block text-[#5c5445] text-[9px]">ACCOUNT BALANCE ($)</label>
          <input
            type="number"
            value={balance}
            onChange={(e) => setBalance(Number(e.target.value))}
            className="w-full bg-[#f4ead9] border border-[#2b2620] px-2 py-1 outline-none font-bold"
          />
        </div>
        <div>
          <label className="block text-[#5c5445] text-[9px]">MAX RISK (%)</label>
          <input
            type="number"
            step="0.1"
            value={riskPercent}
            onChange={(e) => setRiskPercent(Number(e.target.value))}
            className="w-full bg-[#f4ead9] border border-[#2b2620] px-2 py-1 outline-none font-bold"
          />
        </div>
        <div>
          <label className="block text-[#5c5445] text-[9px]">STOP LOSS (PIPS/TICKS)</label>
          <input
            type="number"
            value={stopPips}
            onChange={(e) => setStopPips(Number(e.target.value))}
            className="w-full bg-[#f4ead9] border border-[#2b2620] px-2 py-1 outline-none font-bold"
          />
        </div>
        <div>
          <label className="block text-[#5c5445] text-[9px]">PIP VALUE ($/PIP)</label>
          <input
            type="number"
            value={pipValue}
            onChange={(e) => setPipValue(Number(e.target.value))}
            className="w-full bg-[#f4ead9] border border-[#2b2620] px-2 py-1 outline-none font-bold"
          />
        </div>
      </div>

      <div className="pt-2 border-t border-dotted border-[#2b2620]/40 flex justify-between items-center font-mono text-[11px]">
        <div>
          <span className="text-[#5c5445] text-[10px]">Max Risk: </span>
          <span className="font-bold text-[#8a3b2d]">${riskAmount.toFixed(2)}</span>
        </div>
        <div>
          <span className="text-[#5c5445] text-[10px]">Position Size: </span>
          <span className="font-bold text-[#2b2620]">{positionSize} Lots</span>
        </div>
        <div>
          <span className="text-[#5c5445] text-[10px]">1:3 TP Target: </span>
          <span className="font-bold text-[#6a7d4f]">${targetProfit}</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Interactive Confluence Checklist ---------------------- */
function ConfluenceChecklist({ items = [] }) {
  const [checked, setChecked] = useState({});

  const toggle = (idx) => {
    setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const total = items.length;
  const count = Object.values(checked).filter(Boolean).length;
  const score = total > 0 ? Math.round((count / total) * 100) : 0;

  return (
    <div className="mt-4 p-3" style={{ border: "1.5px solid #2b2620", borderRadius: "8px 2px 8px 2px", background: "#fdfbf7" }}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <CheckSquare size={15} color="#2b2620" />
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#2b2620]">CONFLUENCE CHECKLIST</span>
        </div>
        <span
          className="font-mono text-[10px] font-bold px-2 py-0.5"
          style={{
            border: "1px solid #2b2620",
            borderRadius: "10px",
            background: score >= 75 ? "#6a7d4f" : score >= 50 ? "#c9a227" : "#8a3b2d",
            color: "#f4ead9",
          }}
        >
          {score}% Alignment
        </span>
      </div>

      <div className="space-y-1.5">
        {items.map((item, i) => (
          <label key={i} className="flex items-start gap-2 cursor-pointer font-mono text-[11px] text-[#2b2620]">
            <input
              type="checkbox"
              checked={!!checked[i]}
              onChange={() => toggle(i)}
              className="mt-0.5 accent-[#8a3b2d]"
            />
            <span className={checked[i] ? "line-through text-[#8a8168]" : ""}>{item}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

/* ---------------- 4-Step Execution Field Manual Modal --------------------- */
function FieldManualModal({ onClose }) {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "1. Higher Timeframe (HTF) Bias",
      icon: <TrendingUp size={20} color="#8a3b2d" />,
      desc: "Identify whether the Daily/4H chart is expanding toward Buy-Side Liquidity (BSL) or Sell-Side Liquidity (SSL).",
      rules: [
        "Mark the Daily & 4H Fair Value Gaps (FVG) and Order Blocks.",
        "Check if the market structure is making Higher Highs or Lower Lows.",
        "Never enter against the 4H directional flow unless fading a major Daily extreme.",
      ],
    },
    {
      title: "2. Session Kill Zone Alignment",
      icon: <Clock size={20} color="#8a3b2d" />,
      desc: "Algorithms deliver high-volatility price moves during specific liquidity windows.",
      rules: [
        "London Kill Zone: 02:00 AM – 05:00 AM EST (Creates session High/Low of the day).",
        "New York Kill Zone: 07:00 AM – 11:00 AM EST (Continuation or reversal of London).",
        "Avoid trading during low-volume mid-day chop (12:00 PM – 02:00 PM EST).",
      ],
    },
    {
      title: "3. Liquidity Sweep & Entry Trigger",
      icon: <Crosshair size={20} color="#8a3b2d" />,
      desc: "Wait for institutional displacement after a false breakout raid.",
      rules: [
        "Price sweeps Asian High/Low or Prior Day High/Low.",
        "Aggressive displacement candle leaves a fresh 1m/5m Fair Value Gap.",
        "Place a limit order at 50% consequent encroachment of the gap.",
      ],
    },
    {
      title: "4. Risk Engine & Execution Math",
      icon: <ShieldAlert size={20} color="#8a3b2d" />,
      desc: "Protect equity with strict position sizing rules.",
      rules: [
        "Risk no more than 0.5% – 1% of account equity per trade.",
        "Stop-loss goes 1-2 ticks beyond the sweep wick (invalidation).",
        "Minimum Risk-to-Reward ratio of 1:3 before entering.",
      ],
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(30,27,22,0.65)", backdropFilter: "blur(3px)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#f4ead9] p-6 sm:p-8 border-3 border-[#2b2620]"
        style={{
          border: "3px solid #2b2620",
          borderRadius: "12px 28px 12px 28px / 24px 12px 28px 12px",
          boxShadow: "5px 6px 0 0 rgba(43,38,32,0.6)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 z-10 w-9 h-9 flex items-center justify-center bg-[#f4ead9] border-2 border-[#2b2620]"
          style={{ borderRadius: "50%" }}
        >
          <X size={18} color="#2b2620" />
        </button>

        <div className="flex items-center gap-2 mb-2">
          <BookOpen size={18} color="#8a3b2d" />
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#5c5445]">FIELD MANUAL — TRADER'S BLUEPRINT</span>
        </div>
        <h2 className="handwriting text-3xl mb-4" style={{ color: "#2b2620" }}>How to Execute Real Trades</h2>

        <div className="flex gap-2 mb-6 border-b border-dashed border-[#2b2620]/30 pb-3 overflow-x-auto">
          {steps.map((s, idx) => (
            <button
              key={idx}
              onClick={() => setStep(idx)}
              className="font-mono text-[11px] px-3 py-1 shrink-0"
              style={{
                border: "1.5px solid #2b2620",
                borderRadius: "12px 4px 12px 4px",
                background: step === idx ? "#2b2620" : "transparent",
                color: step === idx ? "#f4ead9" : "#2b2620",
              }}
            >
              Step {idx + 1}
            </button>
          ))}
        </div>

        <div className="p-4 mb-4" style={{ border: "2px solid #2b2620", borderRadius: "10px 4px 10px 4px", background: "#faf5e8" }}>
          <div className="flex items-center gap-2 mb-2">
            {steps[step].icon}
            <h3 className="handwriting text-xl text-[#2b2620]">{steps[step].title}</h3>
          </div>
          <p className="font-mono text-[12px] text-[#5c5445] mb-4 leading-relaxed">{steps[step].desc}</p>
          <ul className="space-y-2">
            {steps[step].rules.map((r, i) => (
              <li key={i} className="flex gap-2 items-start font-mono text-[11px] text-[#2b2620]">
                <ChevronRight size={14} color="#8a3b2d" className="mt-0.5 shrink-0" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={() => setStep((prev) => (prev > 0 ? prev - 1 : 3))}
            className="font-mono text-xs px-4 py-1.5 border border-[#2b2620] bg-[#f4ead9]"
            style={{ borderRadius: "10px 3px 10px 3px" }}
          >
            ← Previous
          </button>
          <span className="font-mono text-xs text-[#8a8168]">Step {step + 1} of 4</span>
          <button
            onClick={() => setStep((prev) => (prev < 3 ? prev + 1 : 0))}
            className="font-mono text-xs px-4 py-1.5 border border-[#2b2620] bg-[#2b2620] text-[#f4ead9]"
            style={{ borderRadius: "3px 10px 3px 10px" }}
          >
            Next Step →
          </button>
        </div>
      </div>
    </div>
  );
}

/* --------------------------- Modal ---------------------------------------- */
function Sketchbook({ book, onClose, bookmarked, onToggleBookmark }) {
  const [chartStep, setChartStep] = useState(0);

  if (!book) return null;
  const isFree = book.tier === "FREE";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-8"
      style={{ background: "rgba(30,27,22,0.55)", backdropFilter: "blur(2px)" }}
      onClick={onClose}
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto sm:overflow-visible" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 z-10 w-9 h-9 flex items-center justify-center bg-[#f4ead9] border-2 border-[#2b2620]"
          style={{ borderRadius: "50% 45% 55% 48%", boxShadow: "1.5px 1.5px 0 0 #2b2620" }}
          aria-label="Close"
        >
          <X size={18} color="#2b2620" />
        </button>

        <button
          onClick={onToggleBookmark}
          className="absolute -top-3 -left-3 z-10 w-9 h-9 flex items-center justify-center bg-[#f4ead9] border-2 border-[#2b2620]"
          style={{ borderRadius: "45% 55% 48% 50%", boxShadow: "1.5px 1.5px 0 0 #2b2620" }}
          aria-label="Toggle bookmark"
        >
          <Bookmark size={16} fill={bookmarked ? "#8a3b2d" : "none"} color="#2b2620" />
        </button>

        <div
          className="relative flex flex-col sm:flex-row"
          style={{ background: "#f4ead9", border: "3px solid #2b2620", borderRadius: "8px 26px 8px 26px / 20px 8px 26px 8px", boxShadow: "4px 5px 0 0 rgba(43,38,32,0.5)" }}
        >
          <div className="hidden sm:block absolute top-0 bottom-0 left-1/2 w-6 -ml-3 pointer-events-none" style={{ background: "linear-gradient(90deg, transparent, rgba(43,38,32,0.18), transparent)" }} />

          {/* LEFT PAGE */}
          <div className="flex-1 p-6 sm:p-8 sm:border-r-2 sm:border-dashed sm:border-[#2b2620]/40">
            <div className="flex items-center gap-2 mb-1">
              <Crosshair size={16} color="#2b2620" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#5c5445]">FIG. {book.idx} — INTERACTIVE PRICE MAP</span>
            </div>
            <h2 className="handwriting text-2xl mb-3" style={{ color: "#2b2620" }}>{book.full}</h2>

            <div className="p-3" style={{ border: "2px solid #2b2620", borderRadius: "10px 3px 10px 3px", background: "#faf5e8" }}>
              <SketchChart seedId={book.id} activeStep={chartStep} setActiveStep={setChartStep} />
            </div>

            {isFree && <RiskCalculator />}
          </div>

          {/* RIGHT PAGE */}
          <div className="flex-1 p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-1">
              <BookOpen size={16} color="#2b2620" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#5c5445]">VOL. {book.vol} — {VOLUMES[book.vol].label}</span>
            </div>

            {isFree ? (
              <>
                <div className="flex gap-4 mb-3 font-mono text-[10px] text-[#5c5445]">
                  <div>TF: <span className="font-bold text-[#2b2620]">{book.timeframe || "1M-15M"}</span></div>
                  <div>Session: <span className="font-bold text-[#2b2620]">{book.session || "London/NY"}</span></div>
                  <div>R:R: <span className="font-bold text-[#6a7d4f]">{book.rrRatio || "1:3"}</span></div>
                </div>

                <h3 className="handwriting text-xl mb-3" style={{ color: "#2b2620" }}>Strategy Rules</h3>
                <RuleLine icon={<PenLine size={15} />} label="ENTRY" text={book.entry} />
                <RuleLine icon={<ShieldAlert size={15} />} label="STOP-LOSS" text={book.stop} />
                <RuleLine icon={<Target size={15} />} label="TAKE-PROFIT" text={book.tp} />

                {book.checklist && <ConfluenceChecklist items={book.checklist} />}

                <div className="mt-4 font-mono text-[10px] px-2 py-1 inline-block" style={{ border: "1.5px dashed #6a7d4f", color: "#6a7d4f", borderRadius: "8px 2px 8px 2px" }}>
                  FREE VOLUME — fully unlocked
                </div>
              </>
            ) : (
              <>
                <h3 className="handwriting text-xl mb-2" style={{ color: "#2b2620" }}>{book.full}</h3>
                <p className="font-mono text-[11px] text-[#5c5445] mb-4 leading-relaxed">
                  A field-tested edge from the {VOLUMES[book.vol].label.toLowerCase()} volume. The full write-up, worked examples,
                  and annotated charts unlock with a subscription.
                </p>
                <span className="font-mono text-[10px] tracking-[0.15em] text-[#8a3b2d] block mb-2">HIDDEN CONCEPTS INSIDE</span>
                <ul className="space-y-2 mb-6">
                  {book.hidden.map((h, i) => (
                    <li key={i} className="flex gap-2 items-start">
                      <Lock size={12} color="#8a3b2d" className="mt-1 shrink-0" />
                      <span className="font-mono text-[11px] text-[#3a352c]" style={{ filter: "blur(0.35px)" }}>{h}</span>
                    </li>
                  ))}
                </ul>
                <div
                  className="p-4 text-center"
                  style={{
                    border: "2.5px solid #2b2620",
                    borderRadius: "16px 4px 16px 4px / 4px 16px 4px 16px",
                    background: "repeating-linear-gradient(45deg, rgba(43,38,32,0.06) 0, rgba(43,38,32,0.06) 1px, transparent 1px, transparent 6px), #efe4cc",
                    boxShadow: "2px 2px 0 0 rgba(43,38,32,0.4)",
                  }}
                >
                  <Sparkles size={18} className="mx-auto mb-1" color="#a8791f" />
                  <p className="handwriting text-lg mb-2" style={{ color: "#2b2620" }}>Upgrade Subscription to Unlock</p>
                  <button
                    className="handwriting text-base px-5 py-1.5"
                    style={{ border: "2px solid #2b2620", borderRadius: "20px 6px 20px 6px", background: "#2b2620", color: "#f4ead9", boxShadow: "1.5px 1.5px 0 0 rgba(43,38,32,0.5)" }}
                  >
                    Unlock Vol. {book.vol} →
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function RuleLine({ icon, label, text }) {
  return (
    <div className="mb-3 flex gap-2 items-start">
      <span className="mt-0.5 text-[#8a3b2d]">{icon}</span>
      <div>
        <div className="font-mono text-[9px] tracking-[0.15em] text-[#8a3b2d] mb-0.5">{label}</div>
        <div className="handwriting text-[14px] leading-snug text-[#2b2620]">{text}</div>
      </div>
    </div>
  );
}

function Chip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="font-mono text-[11px] px-3 py-1 tracking-wide transition-colors"
      style={{
        border: `1.8px solid #2b2620`,
        borderRadius: "14px 4px 14px 4px",
        background: active ? "#2b2620" : "transparent",
        color: active ? "#f4ead9" : "#2b2620",
        boxShadow: active ? "1.5px 1.5px 0 0 rgba(43,38,32,0.4)" : "none",
      }}
    >
      {children}
    </button>
  );
}

const BOOKMARK_KEY = "strategyshelf.bookmarks";

export default function App() {
  const [query, setQuery] = useState("");
  const [tier, setTier] = useState("All");
  const [volume, setVolume] = useState("All");
  const [selected, setSelected] = useState(null);
  const [bookmarks, setBookmarks] = useState(new Set());
  const [showManual, setShowManual] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(BOOKMARK_KEY);
      if (raw) setBookmarks(new Set(JSON.parse(raw)));
    } catch (e) {
      /* ignore */
    }
  }, []);

  const toggleBookmark = useCallback((id) => {
    setBookmarks((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      try {
        localStorage.setItem(BOOKMARK_KEY, JSON.stringify([...next]));
      } catch (e) {
        /* ignore */
      }
      return next;
    });
  }, []);

  const drawRandom = useCallback(() => {
    const freeBooks = BOOKS.filter((b) => b.tier === "FREE");
    const pickBook = freeBooks[Math.floor(Math.random() * freeBooks.length)];
    setSelected(pickBook);
  }, []);

  const filtered = useMemo(() => {
    return BOOKS.filter((b) => {
      const q = query.trim().toLowerCase();
      const matchesQuery = q === "" || b.title.toLowerCase().includes(q) || b.full.toLowerCase().includes(q) || b.code.toLowerCase().includes(q);
      const matchesTier = tier === "All" || b.tier === tier.toUpperCase();
      const matchesVol = volume === "All" || b.vol === Number(volume);
      return matchesQuery && matchesTier && matchesVol;
    });
  }, [query, tier, volume]);

  const byVolume = useCallback((v) => filtered.filter((b) => b.vol === v), [filtered]);

  return (
    <div
      className="min-h-screen w-full"
      style={{
        background:
          "linear-gradient(rgba(120,140,160,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(120,140,160,0.14) 1px, transparent 1px), #f4f1ea",
        backgroundSize: "26px 26px, 26px 26px, auto",
      }}
    >
      <InkFilters />
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8">
        <header className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <PenLine size={18} color="#2b2620" />
              <span className="font-mono text-[10px] tracking-[0.3em] text-[#8a8168]">FIELD JOURNAL NO. 004</span>
            </div>
            <h1 className="handwriting text-4xl sm:text-5xl" style={{ color: "#2b2620" }}>StrategyShelf</h1>
            <p className="font-mono text-[11px] text-[#8a8168] mt-1">
              a private library of trading strategies, sketched by hand — all {BOOKS.length} volumes
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setShowManual(true)}
              className="font-mono text-xs px-3 py-1.5 flex items-center gap-1.5"
              style={{
                border: "2px solid #2b2620",
                borderRadius: "14px 4px 14px 4px",
                background: "#f4ead9",
                boxShadow: "2px 2px 0 0 #2b2620",
              }}
            >
              <BookOpen size={14} color="#8a3b2d" />
              <span>📐 Field Manual</span>
            </button>

            <button
              onClick={drawRandom}
              className="font-mono text-xs px-3 py-1.5 flex items-center gap-1.5"
              style={{
                border: "2px solid #2b2620",
                borderRadius: "4px 14px 4px 14px",
                background: "#2b2620",
                color: "#f4ead9",
                boxShadow: "2px 2px 0 0 rgba(43,38,32,0.5)",
              }}
            >
              <Shuffle size={14} />
              <span>🎲 Draw Strategy</span>
            </button>
          </div>
        </header>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-10">
          <div
            className="relative flex items-center gap-2 px-3 py-2 flex-1"
            style={{ border: "2px solid #2b2620", borderRadius: "14px 4px 14px 4px / 4px 14px 4px 14px", background: "#faf5e8", boxShadow: "1.5px 1.5px 0 0 rgba(43,38,32,0.35)" }}
          >
            <Search size={15} color="#5c5445" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="search the shelf… e.g. 'FVG' or 'order block'"
              className="handwriting bg-transparent outline-none w-full text-[15px] placeholder:text-[#8a8168]"
              style={{ color: "#2b2620" }}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {["All", "Free", "Premium"].map((t) => (
              <Chip key={t} active={tier === t} onClick={() => setTier(t)}>{t}</Chip>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <Chip active={volume === "All"} onClick={() => setVolume("All")}>All Vols</Chip>
            {[1, 2, 3, 4].map((v) => (
              <Chip key={v} active={volume === v || volume === String(v)} onClick={() => setVolume(v)}>Vol {v}</Chip>
            ))}
          </div>
        </div>

        <main>
          {[1, 2, 3, 4].map((v) => (
            <Shelf key={v} volNum={v} books={byVolume(v)} onOpen={setSelected} bookmarks={bookmarks} />
          ))}
          {filtered.length === 0 && <p className="font-mono text-sm text-[#8a8168] text-center py-16">— no volumes match that search —</p>}
        </main>

        <footer className="mt-6 pt-4 border-t border-dashed border-[#2b2620]/30 font-mono text-[10px] text-[#8a8168] text-center">
          {BOOKS.length} volumes catalogued · handwritten catalogue, est. this year · {bookmarks.size} bookmarked
        </footer>
      </div>

      <Sketchbook
        book={selected}
        onClose={() => setSelected(null)}
        bookmarked={selected ? bookmarks.has(selected.id) : false}
        onToggleBookmark={() => selected && toggleBookmark(selected.id)}
      />

      {showManual && <FieldManualModal onClose={() => setShowManual(false)} />}
    </div>
  );
}
