"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { CASES } from "./Aboard";
import { ReserveButton } from "./ReserveButton";

const N = CASES.length;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * (03) From bow to stern — expanding cards. Five upright panels sit side by
 * side; the open one widens to show its photo and copy, the others stay as
 * narrow strips with a vertical label. Hover, focus, click, ‹ › or the arrow
 * keys open a panel. Under 768px the panels stack as an accordion.
 *
 * Alternative to the drag carousel in Aboard.tsx (switch in app/page.tsx).
 */
export function AboardCards() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);
  const hoverT = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const el = rowRef.current;
    if (!el || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => () => clearTimeout(hoverT.current), []);

  // While a card is widening, hover may not retarget it: neighbours slide
  // under a still pointer, and switching mid-animation reads as a stutter.
  const SETTLE_MS = 720;
  const busyUntil = useRef(0);
  const hovered = useRef<number | null>(null);

  const open = useCallback((i: number) => {
    const k = ((i % N) + N) % N;
    busyUntil.current = performance.now() + SETTLE_MS;
    setActive(k);
  }, []);
  const go = open;

  // Hover intent (fine pointers only): open the card the pointer rests on,
  // once any running animation has settled.
  const schedule = (delay: number) => {
    clearTimeout(hoverT.current);
    hoverT.current = setTimeout(() => {
      const k = hovered.current;
      if (k === null) return;
      const wait = busyUntil.current - performance.now();
      if (wait > 0) return schedule(wait + 40);
      setActive((cur) => {
        if (cur !== k) busyUntil.current = performance.now() + SETTLE_MS;
        return k;
      });
    }, delay);
  };
  const onHover = (i: number) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    hovered.current = i;
    schedule(180);
  };
  const cancelHover = () => {
    hovered.current = null;
    clearTimeout(hoverT.current);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      go(active + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      go(active - 1);
    }
  };

  return (
    <section id="aboard" className="aboard aboard--cards" data-idx="3" data-theme="abyss" aria-labelledby="aboard-title">
      <div className="aboard__head">
        <h2 id="aboard-title" className="sv-display aboard__title">
          FROM BOW <span className="sv-tail">to stern</span>
        </h2>
        <div className="aboard__controls">
          <span className="sr-only" aria-live="polite">
            {`Place ${pad(active + 1)} of ${pad(N)}`}
          </span>
          <button type="button" className="aboard__nav" onClick={() => go(active - 1)} aria-label="Previous place" aria-controls="aboard-panels">
            ‹
          </button>
          <button type="button" className="aboard__nav" onClick={() => go(active + 1)} aria-label="Next place" aria-controls="aboard-panels">
            ›
          </button>
        </div>
      </div>


      <div
        id="aboard-panels"
        ref={rowRef}
        className="xc"
        data-in={inView ? "true" : undefined}
        onMouseLeave={cancelHover}
        onKeyDown={onKey}
        role="group"
        aria-label="Where it belongs aboard"
      >
        {CASES.map((c, k) => {
          const open = k === active;
          const name = c.t.replace("\n", " ");
          return (
            <article
              key={c.cat}
              className="xc__card"
              data-open={open ? "true" : undefined}
              style={{ "--d": `${k * 90}ms`, "--tint": c.color } as React.CSSProperties}
              onMouseEnter={() => onHover(k)}
            >
              {/* The photo frame keeps the open card's size while the card widens,
                  so the photo is only revealed, never resized mid-animation. */}
              <div className="xc__frame">
                {/* Whole-frame photos: cropped cover while closed, the full frame fades in once open */}
                <Image
                  src={c.img}
                  alt={c.fit === "contain" ? "" : c.alt}
                  aria-hidden={c.fit === "contain" ? true : undefined}
                  fill
                  sizes="(max-width: 767px) 100vw, 70vw"
                  className={c.fit === "contain" ? "xc__img xc__img--back" : "xc__img"}
                  style={{ objectPosition: c.pos }}
                />
                {c.fit === "contain" && (
                  <Image src={c.img} alt={c.alt} fill sizes="(max-width: 767px) 100vw, 40vw" className="xc__img xc__img--whole" style={{ objectPosition: c.pos }} />
                )}
              </div>
              <span className="xc__shade" aria-hidden="true" />

              <button
                type="button"
                className="xc__tab"
                onClick={() => go(k)}
                aria-expanded={open}
                aria-controls={`xc-body-${k}`}
                aria-label={name}
              >
                <span className="xc__tab-name">{c.cat}</span>
              </button>

              <div id={`xc-body-${k}`} className="xc__body" hidden={!open}>
                <span className="xc__rule" aria-hidden="true" />
                <span className="xc__cat">{c.cat}</span>
                <h3 className="xc__name">{c.t}</h3>
                <p className="xc__desc">{c.d}</p>
                <ReserveButton className="sv-btn sv-btn--outline xc__reserve" label={`Reserve the lantern — ${name.toLowerCase()}`}>
                  RESERVE<span aria-hidden="true">→</span>
                </ReserveButton>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
