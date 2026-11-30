import type { Metadata } from "next";
import { SiteChrome } from "@/components/chrome/SiteChrome";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { CheckoutForm } from "@/components/commerce/CheckoutForm";
import { CheckoutSteps } from "@/components/commerce/CheckoutSteps";

export const metadata: Metadata = {
  title: "Checkout — SVELA",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <>
      <SiteChrome mode="page" />
      <main className="checkout" id="top">
        <div className="checkout__inner">
          <CheckoutSteps current="details" editBag requireBag />
          <h1 className="sv-display checkout__title">
            COMPLETE <span className="sv-tail">your purchase.</span>
          </h1>
          <CheckoutForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
