"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Mark } from "@/components/ui/Logo";
import { CHAT_RESULTS } from "@/lib/data/landing";
import { useLandingMotion } from "./MotionContext";

type ChatPhase = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export default function CounsellorChat() {
  const { reducedMotion, showToast } = useLandingMotion();
  const [phase, setPhase] = useState<ChatPhase>(0);
  const [actionTaken, setActionTaken] = useState(false);

  const chatRef = useRef<HTMLDivElement>(null);
  const tokenRef = useRef(0);
  const startedRef = useRef(false);

  const sleep = useCallback(
    (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, reducedMotion ? Math.min(ms, 120) : ms)),
    [reducedMotion],
  );

  const playChat = useCallback(async () => {
    const token = ++tokenRef.current;
    const alive = () => tokenRef.current === token;

    setPhase(0);
    setActionTaken(false);

    await sleep(500);
    if (!alive()) return;
    setPhase(1); // Student message 1

    await sleep(900);
    if (!alive()) return;
    setPhase(2); // Typing indicator 1

    await sleep(1300);
    if (!alive()) return;
    setPhase(3); // Counsellor reply 1

    await sleep(1300);
    if (!alive()) return;
    setPhase(4); // Student message 2

    await sleep(900);
    if (!alive()) return;
    setPhase(5); // Typing indicator 2

    await sleep(1000);
    if (!alive()) return;
    setPhase(6); // Checking eligibility status

    await sleep(1800);
    if (!alive()) return;
    setPhase(7); // Results list

    await sleep(900);
    if (!alive()) return;
    setPhase(8); // Final counsellor message + action buttons
  }, [sleep]);

  useEffect(() => {
    const el = chatRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          observer.disconnect();
          void playChat();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      tokenRef.current += 1;
    };
  }, [playChat]);

  const handleBookCall = () => {
    setActionTaken(true);
    showToast("Taking you to the callback form");
    setTimeout(() => {
      document.getElementById("callback")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }, 400);
  };

  const handleNotYet = () => {
    setActionTaken(true);
    showToast("No problem. Replay any time.");
  };

  return (
    <div className="chat" ref={chatRef} aria-label="Sample conversation with a counsellor">
      <div className="chat-h">
        <Mark size={26} />
        Counsellor <span>Sample conversation</span>
        <button type="button" onClick={() => void playChat()}>
          Replay
        </button>
      </div>

      <div className="msgs" aria-live="polite">
        {phase >= 1 && (
          <div className="m me">I am in Class 12, commerce. I cannot decide between B.Com and BBA.</div>
        )}
        {phase === 2 && (
          <div className="typing" aria-label="Counsellor is typing">
            <i />
            <i />
            <i />
          </div>
        )}
        {phase >= 3 && (
          <div className="m cn">Fair question. What would you like to be doing in five years?</div>
        )}
        {phase >= 4 && (
          <div className="m me">Something in finance. My family would like me to stay in our state.</div>
        )}
        {phase === 5 && (
          <div className="typing" aria-label="Counsellor is typing">
            <i />
            <i />
            <i />
          </div>
        )}
        {phase === 6 && <div className="status">Checking eligibility for three programmes</div>}
        {phase >= 7 && (
          <div className="reslist">
            {CHAT_RESULTS.map((item) => (
              <div key={item.title}>
                <b>{item.title}</b>
                <em className={item.needsConfirm ? "n" : undefined}>{item.status}</em>
              </div>
            ))}
          </div>
        )}
        {phase >= 8 && (
          <div className="m cn">
            Here are three to start with. Shall we book a call to go through them with your parents?
            <div className="acts">
              <button className="go" type="button" disabled={actionTaken} onClick={handleBookCall}>
                Book a call
              </button>
              <button type="button" disabled={actionTaken} onClick={handleNotYet}>
                Not yet
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="composer">
        Type a message
        <span aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M12 19V5M6 11l6-6 6 6" />
          </svg>
        </span>
      </div>
    </div>
  );
}
