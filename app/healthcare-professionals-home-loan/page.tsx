import type { Metadata } from "next";
import { ClientPage } from "./ClientPage";
import { loadPageData, buildPageMetadata, buildJsonLd } from "@/lib/pageLoader";

const PAGE_PATH = "/healthcare-professionals-home-loan";

export async function generateMetadata(): Promise<Metadata> {
  const { settings, pageHeroSettings } = await loadPageData(PAGE_PATH);
  return buildPageMetadata(PAGE_PATH, pageHeroSettings, settings, {
    title: "Healthcare Professionals Home Loan | 90%–95% No LMI Waiver | Mortgage Xperts",
    description:
      "Exclusive home loan benefits for Australian nurses, doctors, pharmacists, and allied health professionals. Borrow up to 90%–95% with zero Lenders Mortgage Insurance (LMI) and 100% overtime recognition.",
    keywords: [
      "healthcare professionals home loan",
      "home loan for nurses",
      "doctor home loan no lmi",
      "medical professional home loan",
      "waive lmi healthcare",
    ],
    imageAlt: "Healthcare Professionals Home Loans Australia",
  });
}

export default async function Page() {
  const { settings } = await loadPageData(PAGE_PATH);

  const jsonLd = buildJsonLd(
    "Healthcare Professionals Home Loans - Mortgage Xperts",
    "Exclusive home loan benefits for Australian healthcare professionals. Borrow up to 90%–95% with zero LMI and 100% overtime recognition.",
    PAGE_PATH,
    settings,
    [
      { name: "Home", item: "https://mortgagexperts.com.au" },
      { name: "Healthcare Professionals", item: `https://mortgagexperts.com.au${PAGE_PATH}` },
    ]
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ClientPage settings={settings} />
    </>
  );
}
