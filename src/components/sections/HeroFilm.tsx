"use client";

import { useEffect, useRef } from "react";

/**
 * Hero yacht film. Muted, looping, inline. The file is a seamless loop (its
 * last second cross-fades into the first) with the index at the front
 * (faststart); phones get a lighter 720p cut. The poster is the film's own
 * first frame so nothing jumps when playback starts. It pauses while off
 * screen, and visitors who ask for reduced motion get the still poster.
 */
export function HeroFilm() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    const apply = () => {
      if (mq.matches || !visible) {
        v.pause();
      } else if (v.paused) {
        v.play().catch(() => {
          /* autoplay refused — the poster stays */
        });
      }
    };
    const io =
      "IntersectionObserver" in window
        ? new IntersectionObserver(([e]) => {
            visible = e.isIntersecting;
            apply();
          })
        : null;
    io?.observe(v);
    apply();
    mq.addEventListener("change", apply);
    return () => {
      io?.disconnect();
      mq.removeEventListener("change", apply);
    };
  }, []);

  return (
    <video
      ref={ref}
      className="hero__film"
      poster="/svela/yachtfilm-poster.jpg"
      aria-label="SVELA lantern aboard a yacht at dusk"
      muted
      autoPlay
      loop
      playsInline
      preload="auto"
    >
      <source src="/svela/yachtfilm-720.mp4" type="video/mp4" media="(max-width: 768px)" />
      <source src="/svela/yachtfilm-1080.mp4" type="video/mp4" />
    </video>
  );
}
