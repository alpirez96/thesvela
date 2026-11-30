import type { Metadata } from "next";
import Link from "next/link";
import { SiteChrome } from "@/components/chrome/SiteChrome";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { CheckoutSteps } from "@/components/commerce/CheckoutSteps";
import { ClearBag } from "@/components/commerce/ClearBag";
import { SectionLabel } from "@/components/commerce/Primitives";
import { verifyOrderSignature } from "@/lib/iyzico";
import { isOrderId } from "@/lib/order";

export const metadata: Metadata = {
  title: "Order confirmed — SVELA",
  robots: { index: false, follow: false },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function OrderSuccessPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const raw = one(sp.order);
  // Only a redirect signed by /api/iyzico/callback confirms an order.
  const order = isOrderId(raw) && verifyOrderSignature(raw, one(sp.sig)) ? raw : null;
  const review = order !== null && one(sp.review) === "1";

  if (!order) {
    return (
      <>
        <SiteChrome mode="page" />
        <main className="order" id="top">
          <div className="order__inner">
            <CheckoutSteps current="confirmation" className="order__steps" />
            <SectionLabel num="(04)">ORDER STATUS</SectionLabel>
            <h1 className="sv-display order__title">
              THANK YOU <span className="sv-tail">see you at sea.</span>
            </h1>
            <p className="order__text">If you completed a payment, a confirmation from iyzico is in your inbox.</p>
            <div className="order__actions">
              <Link href="/" className="sv-btn sv-btn--outline" data-cursor="grow">
                BACK TO SVELA
              </Link>
            </div>
          </div>
        </main>
        <SiteFooter />
      </>
    );
  }

  return (
    <>
      <SiteChrome mode="page" />
      <ClearBag />
      <main className="order order--success" id="top">
        <div className="order__inner">
          <CheckoutSteps current="confirmation" status="complete" className="order__steps" />
          <SectionLabel num="(✓)">ORDER CONFIRMED</SectionLabel>
          <h1 className="sv-display order__title">
            THANK YOU <span className="sv-tail">see you at sea.</span>
          </h1>
          <p className="order__ref">
            <span className="order__ref-k">ORDER REF</span>
            <span className="order__ref-v">{order}</span>
          </p>
          <p className="order__text">
            {review
              ? "Your payment is being reviewed by iyzico. We will confirm by email once it clears, then dispatch within 3 working days."
              : "A confirmation from iyzico is on its way to your inbox. We dispatch within 3 working days."}
          </p>
          <div className="order__actions">
            <Link href="/" className="sv-btn sv-btn--outline" data-cursor="grow">
              BACK TO SVELA
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
