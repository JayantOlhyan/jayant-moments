"use client";

import { useEffect, useState } from "react";

const SESSION_KEY = "jm-intro-seen";
const EXIT_START_MS = 1480;
const UNMOUNT_MS = 1920;

export function StartupIntro() {
  const [phase, setPhase] = useState<"idle" | "playing" | "exiting" | "done">("idle");

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (prefersReduced || alreadySeen) {
      return;
    }

    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }

    const startFrame = window.requestAnimationFrame(() => {
      setPhase("playing");
    });

    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
    }, EXIT_START_MS);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, UNMOUNT_MS);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        window.cancelAnimationFrame(startFrame);
        window.clearTimeout(exitTimer);
        window.clearTimeout(doneTimer);
        setPhase("done");
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(startFrame);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (phase !== "playing" && phase !== "exiting") {
    return null;
  }

  return (
    <div
      role="presentation"
      onClick={() => setPhase("done")}
      data-intro-phase={phase}
      className="jm-intro-overlay fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-paper text-plum select-none"
    >
      <div className="flex flex-col items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 256 256"
          className="h-44 w-44 sm:h-52 sm:w-52"
          aria-hidden="true"
        >
          <g
            fill="none"
            stroke="var(--jm-plum)"
            strokeWidth="5"
            strokeLinejoin="miter"
            strokeLinecap="butt"
          >
            {/* Line entering from the right and retracting into the J junction */}
            <path
              d="M256 93H117"
              pathLength={100}
              className="jm-intro-lead-j"
            />
            {/* Exact JM monogram J: top bar + stem and hook */}
            <path
              d="M117 93H84"
              pathLength={100}
              className="jm-intro-draw-j-top"
            />
            <path
              d="M117 93V140C117 160 85 160 85 140"
              pathLength={100}
              className="jm-intro-draw-j-stem"
            />

            {/* Line entering from the bottom and retracting into the M junction */}
            <path
              d="M132 256V158"
              pathLength={100}
              className="jm-intro-lead-m"
            />
            {/* Exact JM monogram M */}
            <path
              d="M132 158V93L154 124L176 93V158"
              pathLength={100}
              className="jm-intro-draw-m"
            />
          </g>
        </svg>

        <p className="jm-intro-wordmark mt-2 font-display text-2xl tracking-[-0.02em] text-plum sm:text-3xl">
          Jayant Moments
        </p>
      </div>
    </div>
  );
}
