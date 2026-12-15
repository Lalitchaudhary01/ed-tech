"use client";

import { useLandingMotion } from "./MotionContext";

export function HeroProButton() {
  const { selectProfile } = useLandingMotion();
  return (
    <button className="dbtn" type="button" onClick={() => selectProfile("pro", true)}>
      I am a working professional
    </button>
  );
}
