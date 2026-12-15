"use client";

import { useEffect, useRef } from "react";
import { useLandingMotion } from "./MotionContext";

const PATH_D = "M-40 236 C 300 236 400 60 720 96 S 1140 220 1500 60";

export default function ClosingRouteSvg() {
  const { paused, reducedMotion } = useLandingMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const drawRef = useRef<SVGPathElement>(null);
  const tipRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const draw = drawRef.current;
    const tip = tipRef.current;
    if (!svg || !draw || !tip) return;

    const L = draw.getTotalLength();
    const END = 1440;
    let lo = 0;
    let hi = L;
    for (let i = 0; i < 30; i++) {
      const m = (lo + hi) / 2;
      if (draw.getPointAtLength(m).x < END) lo = m;
      else hi = m;
    }
    const endLen = lo;
    const trail = endLen * 0.5;
    const total = endLen + trail;
    const DUR = 6500;
    const HOLD = 0.12;

    const renderFrame = (now: number, still: boolean, startTime: number) => {
      const c = still ? 0.6 : ((now - startTime) / DUR) % 1;
      const u = Math.min(1, c / (1 - HOLD));
      const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      const pos = e * total;
      const head = Math.min(pos, endLen);
      const p = draw.getPointAtLength(head);
      const a = draw.getPointAtLength(Math.max(head - 1, 0));
      const b = draw.getPointAtLength(Math.min(head + 1, L));
      const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;

      tip.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
      const fadeOut = pos > endLen ? Math.max(0, 1 - (pos - endLen) / (trail * 0.5)) : 1;
      const fadeIn = Math.min(1, pos / 90);
      const opacity = (fadeOut * fadeIn).toFixed(2);
      tip.style.opacity = opacity;
      draw.style.strokeDasharray = `${trail} ${L + trail}`;
      draw.style.strokeDashoffset = String(trail - pos);
      draw.style.opacity = opacity;
    };

    const startTime = performance.now();

    if (reducedMotion) {
      draw.style.strokeDasharray = "none";
      draw.style.opacity = "1";
      renderFrame(0, true, startTime);
      draw.style.strokeDasharray = "none";
      tip.style.opacity = "1";
      return;
    }

    if (paused) {
      renderFrame(0, true, startTime);
      return;
    }

    let visible = false;
    let rafId = 0;
    let activeStart = startTime;

    const tick = (now: number) => {
      if (!visible) {
        rafId = 0;
        return;
      }
      renderFrame(now, false, activeStart);
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible && !rafId) {
        activeStart = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    });
    observer.observe(svg);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [paused, reducedMotion]);

  return (
    <svg className="route-big" ref={svgRef} viewBox="0 0 1440 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path className="base" d={PATH_D} />
      <path className="draw" ref={drawRef} d={PATH_D} />
      <path className="rtip" ref={tipRef} d="M-24 -16 L4 0 L-24 16" />
    </svg>
  );
}
