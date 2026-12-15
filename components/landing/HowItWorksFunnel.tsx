"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  FUNNEL_KEYWORDS,
  FUNNEL_PROMPT,
  FUNNEL_SAMPLE_CARDS,
  FUNNEL_STEPS,
} from "@/lib/data/landing";
import { useLandingMotion } from "./MotionContext";

interface FunnelDot {
  x: number;
  y: number;
  ph: number;
  e: number;
  rad: number;
  k?: number;
}

const KEYWORD_ENDS = FUNNEL_KEYWORDS.map((k) => FUNNEL_PROMPT.indexOf(k.match) + k.match.length);

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smoothstep = (t: number) => t * t * (3 - 2 * t);

function createRng(seedInit: number) {
  let seed = seedInit;
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function HowItWorksFunnel() {
  const { paused, reducedMotion } = useLandingMotion();

  const [typedCount, setTypedCount] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [liveStatus, setLiveStatus] = useState<{ text: string; ready: boolean }>({
    text: "Waiting for your details",
    ready: false,
  });
  const [aliveCount, setAliveCount] = useState(60);
  const [chipProgress, setChipProgress] = useState(0);
  const [cardProgress, setCardProgress] = useState(0);
  const [spineDrawProgress, setSpineDrawProgress] = useState(0);
  const [nodeOpacity, setNodeOpacity] = useState(0);
  const [cardSlots, setCardSlots] = useState<number[]>([0, 74, 148]);
  const [spinePath, setSpinePath] = useState("");
  const [nodeTop, setNodeTop] = useState(320);

  const trackRef = useRef<HTMLDivElement>(null);
  const funnelRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const storyRef = useRef({ p: 0, n: 0 });
  const layoutRef = useRef<{ fw: number; fh: number; dots: FunnelDot[]; slots: number[] }>({
    fw: 0,
    fh: 0,
    dots: [],
    slots: [0, 74, 148],
  });
  const visibleRef = useRef(false);

  const drawCanvas = useCallback(
    (time: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      const { fw, fh, dots, slots } = layoutRef.current;
      if (!ctx || !fw) return;

      ctx.clearRect(0, 0, fw, fh);
      const { n, p } = storyRef.current;
      const stageScales = KEYWORD_ENDS.map((end) => smoothstep(clamp((n - end) / 14)));
      const t1 = smoothstep(clamp((p - 0.32) / 0.22));
      const cT = smoothstep(clamp((p - 0.5) / 0.12));

      let alive = 0;
      const survivors: Array<[FunnelDot, number, number]> = [];
      const still = reducedMotion || paused;

      dots.forEach((d) => {
        const s = d.e >= 1 && d.e <= 4 ? stageScales[d.e - 1] : 0;
        if (s < 0.5) alive++;
        const dx = still ? 0 : Math.sin(time * 0.0008 + d.ph) * 2.2;
        const dy = still ? 0 : Math.cos(time * 0.0007 + d.ph * 1.3) * 2.2;
        const x = d.x + dx;
        const y = d.y + dy + s * 14;

        if (d.e === 5) {
          survivors.push([d, x, y]);
          return;
        }

        const alpha = lerp(0.78, 0.13, s) * (1 - cT);
        if (alpha < 0.01) return;

        ctx.fillStyle = `rgba(23,59,91,${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, lerp(d.rad, 2.6, s), 0, Math.PI * 2);
        ctx.fill();
      });

      survivors.forEach(([d, startX, startY]) => {
        const slotIdx = d.k ?? 0;
        const tx = 28;
        const ty = slots[slotIdx] + 32;
        const x = lerp(startX, tx, t1);
        const y = lerp(startY, ty, t1);
        const r = lerp(d.rad, 9, t1);
        const ok = slotIdx < 2;
        const color = ok
          ? [lerp(23, 26, cT), lerp(59, 110, cT), lerp(91, 82, cT)]
          : [23, 59, 91];

        ctx.fillStyle = `rgb(${color.map(Math.round).join(",")})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();

        if (cT > 0.4) {
          ctx.strokeStyle = `rgba(255,255,255,${clamp((cT - 0.4) / 0.4)})`;
          ctx.lineWidth = 2;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.beginPath();
          if (ok) {
            ctx.moveTo(x - 3.6, y + 0.2);
            ctx.lineTo(x - 1, y + 2.8);
            ctx.lineTo(x + 3.8, y - 2.6);
          } else {
            ctx.moveTo(x, y - 3.4);
            ctx.lineTo(x, y + 0.6);
            ctx.moveTo(x, y + 3.2);
            ctx.lineTo(x, y + 3.3);
          }
          ctx.stroke();
        }
      });

      const nextAlive = cT > 0.5 ? 3 : alive;
      setAliveCount((prev) => (prev === nextAlive ? prev : nextAlive));
    },
    [paused, reducedMotion],
  );

  const layoutFunnel = useCallback(() => {
    const funnel = funnelRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!funnel || !canvas || !ctx) return;

    const fw = funnel.clientWidth;
    const fh = funnel.clientHeight;
    if (!fw) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = fw * dpr;
    canvas.height = fh * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const T = 88;
    const cols = 6;
    const rows = 10;
    const cw = fw / cols;
    const rh = (fh - T - 12) / rows;
    const rand = createRng(11);

    const dots: FunnelDot[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        dots.push({
          x: cw * (c + 0.5) + (rand() - 0.5) * cw * 0.6,
          y: T + rh * (r + 0.5) + (rand() - 0.5) * rh * 0.6,
          ph: rand() * Math.PI * 2,
          e: 0,
          rad: 3.6 + rand() * 1.5,
        });
      }
    }

    const survivors = [10, 31, 51];
    const rest = dots.map((_, idx) => idx).filter((idx) => !survivors.includes(idx));
    for (let i = rest.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [rest[i], rest[j]] = [rest[j], rest[i]];
    }
    rest.forEach((id, k) => {
      dots[id].e = k < 19 ? 1 : k < 38 ? 2 : k < 51 ? 3 : 4;
    });
    survivors.forEach((id, k) => {
      dots[id].e = 5;
      dots[id].k = k;
    });

    const cardHeight = 64;
    const gap = 10;
    const start = T + (fh - T - 56 - 3 * cardHeight - 2 * gap) * 0.45;
    const slots = [0, 1, 2].map((i) => start + i * (cardHeight + gap));
    const y0 = slots[0] + cardHeight / 2;

    layoutRef.current = { fw, fh, dots, slots };
    setCardSlots(slots);
    setSpinePath(`M28 ${y0} L28 ${fh - 12 - 48 - 2}`);
    setNodeTop(fh - 12 - 48);
    drawCanvas(0);
  }, [drawCanvas]);

  const updateFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const r = track.getBoundingClientRect();
    const total = r.height - window.innerHeight * 0.85;
    const p = clamp(-r.top / (total || 1));
    const n = Math.round(clamp(p / 0.28) * FUNNEL_PROMPT.length);

    storyRef.current = { p, n };
    setTypedCount((prev) => (prev === n ? prev : n));
    setChipProgress(n);

    const stepIdx = p > 0.62 ? 2 : n >= KEYWORD_ENDS[0] ? 1 : 0;
    setActiveStep((prev) => (prev === stepIdx ? prev : stepIdx));

    const msg =
      p < 0.02
        ? "Waiting for your details"
        : p < 0.3
          ? "Narrowing the options"
          : p < 0.62
            ? "Three programmes left"
            : "Ready to discuss with a counsellor";
    const ready = p >= 0.62;
    setLiveStatus((prev) => (prev.text === msg && prev.ready === ready ? prev : { text: msg, ready }));

    const cT = smoothstep(clamp((p - 0.5) / 0.12));
    setCardProgress(cT);
    setSpineDrawProgress(clamp((p - 0.62) / 0.2));
    setNodeOpacity(clamp((p - 0.8) / 0.1));

    if (reducedMotion || !visibleRef.current) {
      drawCanvas(0);
    }
  }, [drawCanvas, reducedMotion]);

  useEffect(() => {
    layoutFunnel();
    updateFromScroll();

    const track = trackRef.current;
    if (!track) return;

    let animRaf = 0;
    let scrollRaf = 0;

    const loop = () => {
      if (!visibleRef.current || reducedMotion || paused) {
        animRaf = 0;
        return;
      }
      drawCanvas(performance.now());
      animRaf = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visibleRef.current = Boolean(entry?.isIntersecting);
      if (visibleRef.current && !reducedMotion && !paused && !animRaf) {
        animRaf = requestAnimationFrame(loop);
      }
    });
    observer.observe(track);

    if (paused) {
      drawCanvas(0);
    }

    const onScroll = () => {
      if (!scrollRaf) {
        scrollRaf = requestAnimationFrame(() => {
          updateFromScroll();
          scrollRaf = 0;
        });
      }
    };

    const onResize = () => {
      layoutFunnel();
      updateFromScroll();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (animRaf) cancelAnimationFrame(animRaf);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
    };
  }, [drawCanvas, layoutFunnel, paused, reducedMotion, updateFromScroll]);

  return (
    <section id="how" className="story">
      <div className="story-track" ref={trackRef}>
        <div className="story-pin">
          <div className="dw story-grid">
            <div className="story-copy">
              <h2>Tell us where you are. Leave with a shortlist.</h2>
              <div className="ask">
                <p className="lbl">What would you like help with?</p>
                <p className="q" aria-hidden="true">
                  <span>{FUNNEL_PROMPT.slice(0, typedCount)}</span>
                  {typedCount === 0 && (
                    <span className="ph">Class, stream, goals, where you would like to study</span>
                  )}
                  <i className="caret" aria-hidden="true" />
                </p>
                <p className="sr">{FUNNEL_PROMPT}</p>
              </div>
              <ol className="steps">
                {FUNNEL_STEPS.map((step, idx) => (
                  <li key={step.title} className={idx <= activeStep ? "on" : undefined}>
                    <b>{step.title}</b>
                    <span>{step.description}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="funnel-w">
              <p className="sr">
                Sample: sixty programmes are narrowed to three as the profile is read, using Class 12, Commerce, Finance and home state. The three that remain lead to a counsellor call.
              </p>
              <div className="funnel" ref={funnelRef}>
                <div className="fchips" aria-hidden="true">
                  {FUNNEL_KEYWORDS.map((kw, idx) => (
                    <span key={kw.chip} className={chipProgress >= KEYWORD_ENDS[idx] ? "on" : undefined}>
                      {kw.chip}
                    </span>
                  ))}
                </div>
                <p className="fcount" aria-hidden="true">
                  <b>{aliveCount}</b> sample programmes in view
                </p>
                <div className="fcards" aria-hidden="true">
                  {FUNNEL_SAMPLE_CARDS.map((card, idx) => {
                    const opacity = smoothstep(clamp(cardProgress * 1.5 - idx * 0.22));
                    return (
                      <div
                        key={card.title}
                        className="fc"
                        style={{
                          top: `${cardSlots[idx]}px`,
                          height: "64px",
                          opacity,
                          transform: `translateY(${((1 - opacity) * 10).toFixed(1)}px)`,
                        }}
                      >
                        <b>{card.title}</b>
                        <small>{card.institution}</small>
                        <em className={card.needsConfirm ? "n" : undefined}>{card.status}</em>
                      </div>
                    );
                  })}
                </div>
                <svg className="fspine" aria-hidden="true">
                  <path className="fbase" d={spinePath} style={{ opacity: cardProgress }} />
                  <path
                    className="fdraw"
                    d={spinePath}
                    pathLength={1}
                    style={{ strokeDashoffset: 1 - spineDrawProgress }}
                  />
                </svg>
                <a
                  className="fnode"
                  href="#callback"
                  inert={nodeOpacity < 0.5}
                  style={{ top: `${nodeTop}px`, opacity: nodeOpacity }}
                >
                  <span className="fi">
                    <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden="true">
                      <path
                        d="M16 24.5V8.5M9.5 15 16 8.5 22.5 15"
                        stroke="#08C596"
                        strokeWidth="3.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                    </svg>
                  </span>
                  <span>
                    <b>Talk it through with a counsellor</b>
                    <small>Go through the shortlist together</small>
                  </span>
                </a>
                <canvas ref={canvasRef} className="fcv" aria-hidden="true" />
              </div>
              <p className={`live${liveStatus.ready ? " on" : ""}`}>{liveStatus.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
