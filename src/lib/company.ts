/**
 * Seller (satıcı) details — the single source for the footer and every legal
 * page (Mesafeli Satış Sözleşmesi, Ön Bilgilendirme Formu, İptal ve İade,
 * Gizlilik ve KVKK). Fill these in once; everything else updates.
 *
 * Values in [KÖŞELİ PARANTEZ] are placeholders still waiting for real data.
 */

export const COMPANY = {
  /** Brand shown to customers */
  brand: "SVELA",
  /** Ticari ünvan, e.g. "SVELA Denizcilik Ticaret Ltd. Şti." */
  legalName: "[ŞİRKET ÜNVANI]",
  /** Açık adres (street, no, district) */
  address: "[AÇIK ADRES]",
  /** İlçe / İl, e.g. "Bodrum / Muğla" */
  city: "[İLÇE / İL]",
  postalCode: "[POSTA KODU]",
  country: "Türkiye",
  /** Customer-facing phone, e.g. "+90 252 000 00 00" */
  phone: "[TELEFON]",
  /** Customer-facing e-mail, e.g. "hello@thesvela.com" */
  email: "[E-POSTA]",
  /** KEP adresi (optional — leave "" if none) */
  kep: "",
  /** MERSİS numarası (optional for sole proprietors — leave "" if none) */
  mersis: "[MERSİS NO]",
  taxOffice: "[VERGİ DAİRESİ]",
  taxNumber: "[VERGİ NO]",
  /** Ticaret sicil no (optional) */
  tradeRegistry: "",
  website: "https://thesvela.vercel.app",
  /** Payment institution that processes card payments, e.g. "iyzico" or "PayTR" */
  paymentProvider: "[ÖDEME KURULUŞU]",
  /** Shipping company used for delivery */
  carrier: "[KARGO FİRMASI]",
  /** Shipping cost terms shown in the contracts, e.g. "Türkiye içi gönderimlerde kargo ücretsizdir." */
  shippingCost: "[KARGO ÜCRETİ BİLGİSİ — ör. Türkiye içi gönderimlerde kargo ücretsizdir.]",
  /** Countries shipped to, e.g. "Türkiye" or "Türkiye ve Avrupa Birliği ülkeleri" */
  shipsTo: "[GÖNDERİM YAPILAN ÜLKELER]",
  /** Working days within which an order is dispatched (matches the product page) */
  dispatchDays: 3,
  /** Right of withdrawal in days (Mesafeli Sözleşmeler Yönetmeliği: at least 14) */
  withdrawalDays: 14,
  /** Last update shown on the legal pages (YYYY-MM-DD) */
  legalUpdated: "2026-12-01",
} as const;

/** One-line address for the footer and contracts. */
export function fullAddress(): string {
  const c = COMPANY;
  return [c.address, [c.postalCode, c.city].filter(Boolean).join(" "), c.country].filter(Boolean).join(", ");
}

/** Pages the footer and checkout link to. */
export const LEGAL_PAGES = [
  { slug: "mesafeli-satis-sozlesmesi", title: "Mesafeli Satış Sözleşmesi" },
  { slug: "on-bilgilendirme-formu", title: "Ön Bilgilendirme Formu" },
  { slug: "iptal-ve-iade", title: "İptal ve İade Koşulları" },
  { slug: "gizlilik-ve-kvkk", title: "Gizlilik ve KVKK Aydınlatma Metni" },
] as const;

export type LegalSlug = (typeof LEGAL_PAGES)[number]["slug"];

export const legalHref = (slug: LegalSlug) => `/legal/${slug}`;
