"use client";

import { ReactNode, useEffect, useRef } from "react";

/**
 * Runs a preview's animations only while it's on screen. Seven previews
 * each tick dozens of SMIL/CSS animations; pausing the off-screen ones
 * keeps the main thread free for scrolling.
 *
 * SMIL is paused per <svg> via pauseAnimations(); CSS keyframes are
 * paused by the `[data-paused]` rule in globals.css. Reduced-motion users
 * get a still frame.
 */
export function PreviewPlayer({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const setPlaying = (playing: boolean) => {
      el.querySelectorAll("svg").forEach((svg) =>
        playing ? svg.unpauseAnimations() : svg.pauseAnimations()
      );
      if (playing) el.removeAttribute("data-paused");
      else el.setAttribute("data-paused", "");
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => setPlaying(entry.isIntersecting),
      { rootMargin: "120px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return <div ref={ref}>{children}</div>;
}
