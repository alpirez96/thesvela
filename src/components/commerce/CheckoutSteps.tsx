"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export type CheckoutStep = "bag" | "details" | "payment" | "confirmation";

const STEPS: readonly { key: CheckoutStep; num: string; label: string; short: string }[] = [
  { key: "bag", num: "01", label: "BAG", short: "BAG" },
  { key: "details", num: "02", label: "DETAILS", short: "DETAILS" },
  { key: "payment", num: "03", label: "PAYMENT", short: "PAYMENT" },
  { key: "confirmation", num: "04", label: "CONFIRMATION", short: "DONE" },
];

type State = "done" | "current" | "error" | "todo";

const SR_STATE: Record<State, string> = {
  done: ", completed",
  current: ", current step",
  error: ", not completed",
  todo: "",
};

/**
 * Purchase progress: 01 BAG · 02 DETAILS · 03 PAYMENT · 04 CONFIRMATION.
 *
 * - `status="error"` marks the current step as failed; `"complete"` marks it done too.
 * - `editBag` turns 01 BAG into a button that reopens the bag drawer.
 * - `requireBag` falls back to 01 BAG as the current step when the bag is empty.
 */
export function CheckoutSteps({
  current,
  status = "active",
  editBag = false,
  requireBag = false,
  detailsHref,
  className,
}: {
  current: CheckoutStep;
  status?: "active" | "error" | "complete";
  editBag?: boolean;
  requireBag?: boolean;
  detailsHref?: string;
  className?: string;
}) {
  const { ready, count, open } = useCart();
  const empty = ready && count === 0;
  const active: CheckoutStep = requireBag && empty ? "bag" : current;
  const idx = STEPS.findIndex((s) => s.key === active);

  return (
    <nav
      className={className ? `steps ${className}` : "steps"}
      aria-label="Purchase progress"
      data-pending={requireBag && !ready ? "true" : undefined}
    >
      <ol className="steps__list">
        {STEPS.map((s, i) => {
          const isCurrent = i === idx;
          const state: State =
            i < idx || (isCurrent && status === "complete" && !(requireBag && empty))
              ? "done"
              : isCurrent
                ? status === "error"
                  ? "error"
                  : "current"
                : "todo";
          const body = (
            <>
              <span className="steps__num">{s.num}</span>
              <span className="steps__label">
                <span className="steps__full">{s.label}</span>
                <span className="steps__short" aria-hidden="true">
                  {s.short}
                </span>
              </span>
              {state === "done" && (
                <span className="steps__mark" aria-hidden="true">
                  ✓
                </span>
              )}
              {state === "error" && (
                <span className="steps__mark" aria-hidden="true">
                  ×
                </span>
              )}
              <span className="sr-only">{SR_STATE[state]}</span>
            </>
          );

          let el: React.ReactNode;
          if (s.key === "bag" && editBag && ready && count > 0) {
            el = (
              <button type="button" className="steps__step steps__step--link" onClick={open} data-cursor="grow">
                {body}
                <span className="sr-only"> — edit your bag</span>
              </button>
            );
          } else if (s.key === "details" && detailsHref && state === "done") {
            el = (
              <Link href={detailsHref} className="steps__step steps__step--link" data-cursor="grow">
                {body}
                <span className="sr-only"> — edit your details</span>
              </Link>
            );
          } else {
            el = <span className="steps__step">{body}</span>;
          }

          return (
            <li key={s.key} className="steps__item" data-state={state} aria-current={isCurrent ? "step" : undefined}>
              {el}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
