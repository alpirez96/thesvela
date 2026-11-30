"use client";

import { useCart } from "@/lib/cart";

/**
 * RESERVE action: puts one lantern in the bag (never more than one from here)
 * and opens the bag drawer.
 */
export function ReserveButton({
  className,
  children,
  label,
}: {
  className: string;
  children: React.ReactNode;
  /** Accessible name when the visible text needs context. */
  label?: string;
}) {
  const { reserve } = useCart();
  return (
    // An anchor so it still works (scrolls to the product) before hydration.
    <a
      href="#buy"
      role="button"
      className={className}
      data-cursor="grow"
      aria-haspopup="dialog"
      aria-label={label}
      onClick={(e) => {
        e.preventDefault();
        reserve();
      }}
      onKeyDown={(e) => {
        if (e.key === " ") {
          e.preventDefault();
          reserve();
        }
      }}
    >
      {children}
    </a>
  );
}
