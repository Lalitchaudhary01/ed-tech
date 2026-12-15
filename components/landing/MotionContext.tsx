"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { ProfileKey } from "@/lib/data/landing";

interface MotionContextValue {
  paused: boolean;
  reducedMotion: boolean;
  togglePause: () => void;
  showToast: (message: string) => void;
  selectedProfile: ProfileKey;
  profileTriggerCount: number;
  selectProfile: (profile: ProfileKey, scrollToBoard?: boolean) => void;
  boardRef: React.RefObject<HTMLDivElement | null>;
}

const MotionContext = createContext<MotionContextValue | null>(null);

export function useLandingMotion(): MotionContextValue {
  const ctx = useContext(MotionContext);
  if (!ctx) {
    throw new Error("useLandingMotion must be used within MotionProvider");
  }
  return ctx;
}

const PAUSE_STORAGE_KEY = "disha.pause";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: "", visible: false });
  const [selectedProfile, setSelectedProfile] = useState<ProfileKey>("student");
  const [profileTriggerCount, setProfileTriggerCount] = useState(0);

  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const boardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMqChange);

    try {
      const saved = localStorage.getItem(PAUSE_STORAGE_KEY) === "1";
      setPaused(saved);
    } catch {
      /* storage unavailable */
    }

    return () => {
      mq.removeEventListener("change", onMqChange);
      clearTimeout(toastTimer.current);
      document.documentElement.classList.remove("paused");
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("paused", paused);
  }, [paused]);

  const togglePause = useCallback(() => {
    setPaused((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(PAUSE_STORAGE_KEY, next ? "1" : "0");
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  }, []);

  const showToast = useCallback((message: string) => {
    setToast({ message, visible: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2200);
  }, []);

  const selectProfile = useCallback(
    (profile: ProfileKey, scrollToBoard = false) => {
      setSelectedProfile(profile);
      setProfileTriggerCount((c) => c + 1);
      if (scrollToBoard && boardRef.current) {
        boardRef.current.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "center",
        });
      }
    },
    [reducedMotion],
  );

  return (
    <MotionContext.Provider
      value={{
        paused,
        reducedMotion,
        togglePause,
        showToast,
        selectedProfile,
        profileTriggerCount,
        selectProfile,
        boardRef,
      }}
    >
      {children}

      <button
        type="button"
        className="mpause"
        hidden={reducedMotion}
        aria-pressed={paused}
        aria-label={paused ? "Play animations" : "Pause animations"}
        onClick={togglePause}
      >
        <svg className="i-pause" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 6v12M15 6v12" />
        </svg>
        <svg className="i-play" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 5.5v13l10-6.5z" />
        </svg>
      </button>

      <div className={`toast-bar${toast.visible ? " show" : ""}`} role="status" aria-live="polite">
        {toast.message}
      </div>
    </MotionContext.Provider>
  );
}
