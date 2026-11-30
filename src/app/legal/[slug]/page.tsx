import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteChrome } from "@/components/chrome/SiteChrome";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { GizlilikKvkk, IptalIade, MesafeliSatis, OnBilgilendirme } from "@/components/legal/documents";
import { COMPANY, LEGAL_PAGES, legalHref, type LegalSlug } from "@/lib/company";

const BODIES: Record<LegalSlug, () => React.ReactElement> = {
  "mesafeli-satis-sozlesmesi": MesafeliSatis,
  "on-bilgilendirme-formu": OnBilgilendirme,
  "iptal-ve-iade": IptalIade,
  "gizlilik-ve-kvkk": GizlilikKvkk,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return LEGAL_PAGES.map((p) => ({ slug: p.slug }));
}

function find(slug: string) {
  return LEGAL_PAGES.find((p) => p.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = find((await params).slug);
  return { title: page ? `${page.title} — SVELA` : "SVELA" };
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = find(slug);
  if (!page) notFound();
  const Body = BODIES[page.slug];
  const [y, m, d] = COMPANY.legalUpdated.split("-");

  return (
    <>
      <SiteChrome mode="page" />
      <main className="legal" lang="tr">
        <div className="legal__inner">
          <nav className="legal__nav" aria-label="Yasal sayfalar">
            {LEGAL_PAGES.map((p) => (
              <Link key={p.slug} href={legalHref(p.slug)} aria-current={p.slug === page.slug ? "page" : undefined}>
                {p.title.toUpperCase()}
              </Link>
            ))}
          </nav>
          <h1 className="legal__title">{page.title}</h1>
          <p className="legal__meta">
            Son güncelleme: {d}.{m}.{y}
          </p>
          <div className="legal__body">
            <Body />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
