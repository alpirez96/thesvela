import Link from "next/link";
import { COMPANY, fullAddress, LEGAL_PAGES, legalHref } from "@/lib/company";

/**
 * Site footer: seller identity (ünvan, açık adres, telefon, e-posta, tax/MERSİS),
 * links to the legal pages, and the certification line. Shown on every page,
 * as payment-provider reviews (PayTR, iyzico) require.
 */
export function SiteFooter({ className = "" }: { className?: string }) {
  const c = COMPANY;
  const ids = [
    c.mersis && `MERSİS ${c.mersis}`,
    c.taxOffice && c.taxNumber && `${c.taxOffice} V.D. ${c.taxNumber}`,
    c.tradeRegistry && `Ticaret Sicil ${c.tradeRegistry}`,
  ].filter(Boolean);

  return (
    <footer className={`sv-foot ${className}`.trim()}>
      <div className="sv-foot__grid">
        <div className="sv-foot__col">
          <p className="sv-foot__h">SATICI</p>
          <p className="sv-foot__name">{c.legalName}</p>
          <address className="sv-foot__addr">{fullAddress()}</address>
          {ids.length > 0 && <p className="sv-foot__ids">{ids.join(" · ")}</p>}
        </div>

        <div className="sv-foot__col">
          <p className="sv-foot__h">İLETİŞİM</p>
          <ul className="sv-foot__list">
            <li>
              <span className="sv-foot__k">TEL</span>
              <a href={`tel:${c.phone.replace(/[^\d+]/g, "")}`}>{c.phone}</a>
            </li>
            <li>
              <span className="sv-foot__k">E-POSTA</span>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </li>
            {c.kep && (
              <li>
                <span className="sv-foot__k">KEP</span>
                <span>{c.kep}</span>
              </li>
            )}
            <li>
              <span className="sv-foot__k">INSTAGRAM</span>
              <a href="https://www.instagram.com/thesvela/" target="_blank" rel="noopener">
                @thesvela
              </a>
            </li>
          </ul>
        </div>

        <nav className="sv-foot__col" aria-label="Yasal bilgiler">
          <p className="sv-foot__h">YASAL</p>
          <ul className="sv-foot__list sv-foot__list--links">
            {LEGAL_PAGES.map((p) => (
              <li key={p.slug}>
                <Link href={legalHref(p.slug)}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="sv-foot__base">
        <span>IP67 · CE · ROHS · MARINE INGRESS STANDARD</span>
        <span>SECURE CARD PAYMENT · 256-BIT SSL</span>
        <span>© 2026 {c.brand} · THESVELA.COM</span>
      </div>
    </footer>
  );
}
