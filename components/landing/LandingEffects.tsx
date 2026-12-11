"use client";

import { useEffect } from "react";
import { initLanding } from "@/lib/landing-effects";

/** Starts the landing page's motion and interactions once the markup is on screen. */
export default function LandingEffects() {
  useEffect(() => initLanding(), []);
  return null;
}
