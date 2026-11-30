import type { Metadata } from "next";
import Link from "next/link";
import { SiteChrome } from "@/components/chrome/SiteChrome";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { CheckoutSteps } from "@/components/commerce/CheckoutSteps";
import { Arrow, SectionLabel } from "@/components/commerce/Primitives";
import { isOrderId } from "@/lib/order";

export const metadata: Metadata = {
  title: "Payment not completed — SVELA",
  robots: { index: false, follow: false },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** Copy for the short codes set by /api/iyzico/callback. Nothing else is ever shown. */
const REASONS: Record<string, string> = {
  declined: "The payment was declined by your card issuer.",
  cancelled: "The payment was cancelled before it was completed.",
  mismatch: "The payment could not be matched to your order.",
  error: "We could not confirm the payment with iyzico.",
  missing: "The payment page did not return a result.",
};

const GENERIC = "The payment was cancelled or declined.";

function first(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v;
}

function describe(code: string | undefined): string {
  return code && Object.prototype.hasOwnProperty.call(REASONS, code) ? REASONS[code] : GENERIC;
}

export default async function OrderFailedPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const rawOrder = first(sp.order);
  const order = isOrderId(rawOrder) ? rawOrder : null;
  const reason = describe(first(sp.reason));

  return (
    <>
      <SiteChrome mode="page" />
      <main className="order order--failed" id="top">
        <div className="order__inner">
          <CheckoutSteps current="payment" status="error" editBag detailsHref="/checkout" className="order__steps" />
          <SectionLabel num="(×)">CHECKOUT</SectionLabel>
          <h1 className="sv-display order__title">
            PAYMENT <span className="sv-tail">not completed.</span>
          </h1>
          <p className="order__reason">{reason}</p>
          {order && (
            <p className="order__ref">
              <span className="order__ref-k">ORDER REF</span>
              <span className="order__ref-v">{order}</span>
            </p>
          )}
          <p className="order__text">
            Your bag is still here, so you can try again. If you think the payment went through, contact us
            {order ? " with your order reference" : ""} before trying again.
          </p>
          <div className="order__actions">
            <Link href="/checkout" className="sv-btn sv-btn--primary" data-cursor="grow">
              TRY AGAIN
              <Arrow />
            </Link>
            <Link href="/#contact" className="sv-btn sv-btn--outline" data-cursor="grow">
              CONTACT US
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
