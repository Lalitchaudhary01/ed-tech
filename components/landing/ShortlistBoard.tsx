"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SHORTLIST_PROFILES, type ProfileKey } from "@/lib/data/landing";
import { useLandingMotion } from "./MotionContext";

const CARD_Z_OFFSETS = ["0px", "8px", "0px", "10px", "0px", "6px"] as const;
const SNAKE_ORDER = [0, 1, 2, 5, 4, 3] as const;

export default function ShortlistBoard() {
  const { paused, reducedMotion, selectedProfile, profileTriggerCount, selectProfile, boardRef } = useLandingMotion();

  const [checked, setChecked] = useState<boolean[]>([false, false, false, false, false, false]);
  const [highlightedIdx, setHighlightedIdx] = useState<number | null>(null);
  const [routePath, setRoutePath] = useState("");
  const [routeLength, setRouteLength] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const tiltBoardRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const routeProgRef = useRef<SVGPathElement>(null);

  const touchedRef = useRef(false);
  const runTokenRef = useRef(0);
  const autoDoneRef = useRef(false);
  const checkedRef = useRef(checked);
  checkedRef.current = checked;

  const activeData = SHORTLIST_PROFILES[selectedProfile];
  const checkedCount = checked.filter(Boolean).length;
  const allChecked = checkedCount === activeData.items.length;

  const sleep = useCallback(
    (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, reducedMotion ? Math.min(ms, 120) : ms)),
    [reducedMotion],
  );

  const runSequence = useCallback(
    async (forceReset = false) => {
      const token = ++runTokenRef.current;
      const itemsLength = activeData.items.length;

      if (!forceReset && checkedRef.current.every(Boolean)) {
        setChecked(Array(itemsLength).fill(false));
        return;
      }

      if (forceReset) {
        setChecked(Array(itemsLength).fill(false));
      }

      for (let i = 0; i < itemsLength; i++) {
        if (runTokenRef.current !== token) return;
        setChecked((prev) => {
          if (prev[i]) return prev;
          const next = [...prev];
          next[i] = true;
          return next;
        });
        await sleep(380);
      }
    },
    [activeData.items.length, sleep],
  );

  // Compute SVG snake line through the 6 cards on desktop
  const computeRoute = useCallback(() => {
    if (window.innerWidth <= 1040) return;
    const pts = SNAKE_ORDER.map((idx) => {
      const el = cardRefs.current[idx];
      if (!el) return null;
      return [el.offsetLeft + el.offsetWidth / 2, el.offsetTop + el.offsetHeight / 2] as const;
    });
    if (pts.some((p) => p === null)) return;

    const d = (pts as ReadonlyArray<readonly [number, number]>)
      .map((p, k) => `${k === 0 ? "M" : "L"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
      .join(" ");
    setRoutePath(d);
  }, []);

  useEffect(() => {
    if (routePath && routeProgRef.current) {
      setRouteLength(routeProgRef.current.getTotalLength());
    }
  }, [routePath]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => requestAnimationFrame(computeRoute));
    window.addEventListener("resize", computeRoute);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", computeRoute);
    };
  }, [computeRoute, selectedProfile]);

  // Reset board & run auto sequence when profile is explicitly switched via controls
  useEffect(() => {
    if (profileTriggerCount === 0) return;
    runTokenRef.current += 1;
    touchedRef.current = false;
    setChecked(Array(activeData.items.length).fill(false));

    const timer = setTimeout(() => {
      void runSequence(true);
    }, 900);

    return () => {
      clearTimeout(timer);
      runTokenRef.current += 1;
    };
  }, [activeData.items.length, profileTriggerCount, runSequence, selectedProfile]);

  // Auto-run once when stage enters viewport
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || autoDoneRef.current) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || autoDoneRef.current) return;
        autoDoneRef.current = true;
        observer.disconnect();
        timer = setTimeout(() => {
          if (!touchedRef.current && !paused) {
            void runSequence(true);
          }
        }, 1500);
      },
      { threshold: 0.5 },
    );

    observer.observe(stage);
    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [paused, runSequence]);

  // Pointer tilt on fine pointers & wide screens
  useEffect(() => {
    if (reducedMotion) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;

    const stage = stageRef.current;
    const board = tiltBoardRef.current;
    if (!stage || !board) return;

    const BX = 14;
    const BY = -10;
    let tx = BY;
    let ty = BX;
    let cx = BY;
    let cy = BX;
    let raf = 0;

    const tick = () => {
      cx += (tx - cx) * 0.09;
      cy += (ty - cy) * 0.09;
      board.style.transform = `rotateX(${cy.toFixed(2)}deg) rotateY(${cx.toFixed(2)}deg)`;
      if (Math.abs(tx - cx) > 0.02 || Math.abs(ty - cy) > 0.02) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (window.innerWidth <= 1040 || paused) return;
      const r = stage.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      tx = BY + nx * 12;
      ty = BX - ny * 10;
      kick();
    };

    const onLeave = () => {
      tx = BY;
      ty = BX;
      kick();
    };

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [paused, reducedMotion]);

  const toggleItem = (idx: number) => {
    touchedRef.current = true;
    runTokenRef.current += 1;
    setChecked((prev) => prev.map((val, i) => (i === idx ? !val : val)));
  };

  const handleProfileClick = (profile: ProfileKey) => {
    if (profile !== selectedProfile) {
      selectProfile(profile, false);
    }
  };

  const strokeDashoffset = routeLength ? routeLength * (1 - checkedCount / activeData.items.length) : 0;

  return (
    <div className="stagebox ld" style={{ "--i": "6" } as React.CSSProperties}>
      <div className="pw" id="pw" ref={boardRef}>
        <div className="pw-bar">
          <span className="t">Your shortlist</span>
          <div className="seg" data-p={selectedProfile} role="group" aria-label="Example profile">
            <span className="th" aria-hidden="true" />
            {(["student", "pro"] as const).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={selectedProfile === key}
                onClick={() => handleProfileClick(key)}
              >
                {SHORTLIST_PROFILES[key].label}
              </button>
            ))}
          </div>
          <span className="c" role="status">
            <b>{checkedCount}</b> of {activeData.items.length} checked
          </span>
        </div>

        <div className="pw-body">
          <aside className="side" aria-hidden="true">
            <div className="prof">
              <small>Example profile</small>
              <p>{activeData.profile}</p>
            </div>
            <div>
              {activeData.items.map((item, idx) => {
                const isChecked = checked[idx];
                const status = isChecked ? item.status : "idle";
                const statusText = !isChecked
                  ? "Not checked yet"
                  : item.status === "ok"
                    ? "Meets criteria"
                    : item.note ?? "Counsellor to confirm";
                return (
                  <button
                    key={`${selectedProfile}-${item.title}`}
                    type="button"
                    tabIndex={-1}
                    className={`ti${highlightedIdx === idx ? " hl" : ""}`}
                    data-s={status}
                    onClick={() => toggleItem(idx)}
                    onPointerEnter={() => setHighlightedIdx(idx)}
                    onPointerLeave={() => setHighlightedIdx(null)}
                  >
                    <span className="av">
                      {item.code}
                      <b />
                    </span>
                    <span className="tx">
                      <b>{item.title}</b>
                      <small>{statusText}</small>
                    </span>
                    <time>{item.duration}</time>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="deskarea">
            <div className="stage" ref={stageRef}>
              <div className="board" ref={tiltBoardRef}>
                <div className="cards">
                  <svg className="route" aria-hidden="true">
                    <path className="base" d={routePath} />
                    <path
                      ref={routeProgRef}
                      className="prog"
                      d={routePath}
                      style={
                        routeLength
                          ? { strokeDasharray: routeLength, strokeDashoffset }
                          : undefined
                      }
                    />
                  </svg>

                  {activeData.items.map((item, idx) => {
                    const isChecked = checked[idx];
                    const status = isChecked ? item.status : "idle";
                    const statusText = !isChecked
                      ? "Check eligibility"
                      : item.status === "ok"
                        ? "Meets criteria"
                        : item.note ?? "Counsellor to confirm";
                    return (
                      <button
                        key={`${selectedProfile}-${item.title}`}
                        ref={(el) => {
                          cardRefs.current[idx] = el;
                        }}
                        type="button"
                        className={`pc${highlightedIdx === idx ? " hl" : ""}`}
                        data-s={status}
                        style={{ "--n": idx, "--z": CARD_Z_OFFSETS[idx] } as React.CSSProperties}
                        onClick={() => toggleItem(idx)}
                        onPointerEnter={() => setHighlightedIdx(idx)}
                        onPointerLeave={() => setHighlightedIdx(null)}
                        onFocus={() => setHighlightedIdx(idx)}
                        onBlur={() => setHighlightedIdx(null)}
                      >
                        <span className="pc-top">
                          <i className="pill">{item.level}</i>
                          <span>{item.mode}</span>
                        </span>
                        <b className="pc-t">{item.title}</b>
                        <span className="pc-u">{item.institution}</span>
                        <span className="pc-b">
                          <span className="dur">{item.duration}</span>
                          <span className="st">
                            <span className="ck" />
                            <span className="stx">{statusText}</span>
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="deskfoot">
              <span className="hint">Select a programme to check eligibility. Move your pointer to tilt the board.</span>
              <button
                className="dbtn p sm"
                type="button"
                onClick={() => {
                  touchedRef.current = true;
                  void runSequence(false);
                }}
              >
                {allChecked ? "Reset" : "Check all 6"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <p className="caption">Illustrative example. Institutions and programmes shown here are samples, not real listings.</p>
    </div>
  );
}
