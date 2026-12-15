"use client";

import { useEffect, useRef } from "react";
import { HERO_ROUTE_PATHS } from "@/lib/data/landing";
import { useLandingMotion } from "./MotionContext";

interface RouteRefs {
  base: SVGPathElement | null;
  trail: SVGPathElement | null;
  arrow: SVGPathElement | null;
}

export default function HeroRoutesSvg() {
  const { paused, reducedMotion } = useLandingMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const routesRef = useRef<RouteRefs[]>([]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const metrics = HERO_ROUTE_PATHS.map((cfg, idx) => {
      const refs = routesRef.current[idx];
      if (!refs?.base || !refs.trail || !refs.arrow) return null;
      const length = refs.base.getTotalLength();
      return {
        trailEl: refs.trail,
        arrowEl: refs.arrow,
        length,
        offset: cfg.offset,
        durationMs: cfg.durationMs,
        trailLen: Math.min(length * 0.28, 420),
      };
    }).filter((m): m is NonNullable<typeof m> => m !== null);

    const drawFrame = (now: number, isStill: boolean, startTime: number) => {
      metrics.forEach((r) => {
        const cycle = isStill ? 0.62 : ((now - startTime) / r.durationMs + r.offset) % 1;
        const pos = cycle * (r.length + r.trailLen);
        const head = Math.min(pos, r.length);
        const pt = r.trailEl.getPointAtLength(head);
        const pb = r.trailEl.getPointAtLength(Math.max(head - 1, 0));
        const pa = r.trailEl.getPointAtLength(Math.min(head + 1, r.length));
        const angle = (Math.atan2(pa.y - pb.y, pa.x - pb.x) * 180) / Math.PI;

        r.arrowEl.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
        const fade = pos < r.length ? Math.min(1, pos / 120) : Math.max(0, 1 - (pos - r.length) / (r.trailLen * 0.6));
        r.arrowEl.style.opacity = fade.toFixed(2);
        r.trailEl.style.opacity = (0.5 * fade).toFixed(2);
        r.trailEl.style.strokeDasharray = `${r.trailLen} ${r.length + r.trailLen}`;
        r.trailEl.style.strokeDashoffset = String(r.trailLen - pos);
      });
    };

    const startTime = performance.now();
    if (reducedMotion || paused) {
      drawFrame(0, true, startTime);
      return;
    }

    let visible = true;
    let rafId = 0;
    const host = svg.parentElement ?? svg;
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    });
    observer.observe(host);

    const tick = (now: number) => {
      if (!visible) {
        rafId = 0;
        return;
      }
      drawFrame(now, false, startTime);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [paused, reducedMotion]);

  return (
    <svg className="hbg" ref={svgRef} viewBox="0 0 1440 860" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      {HERO_ROUTE_PATHS.map((route, idx) => (
        <g key={route.d} className="hr">
          <path
            className="hb"
            d={route.d}
            ref={(el) => {
              routesRef.current[idx] = { ...routesRef.current[idx], base: el };
            }}
          />
          <path
            className="ht"
            d={route.d}
            ref={(el) => {
              routesRef.current[idx] = { ...routesRef.current[idx], trail: el };
            }}
          />
          <path
            className="ha"
            d="M-11 -7.5 L2 0 L-11 7.5"
            ref={(el) => {
              routesRef.current[idx] = { ...routesRef.current[idx], arrow: el };
            }}
          />
        </g>
      ))}
    </svg>
  );
}
