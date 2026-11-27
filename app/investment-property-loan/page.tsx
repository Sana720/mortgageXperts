import type { Metadata } from "next";
import { ClientPage } from "./ClientPage";
import { loadPageData, buildPageMetadata, buildJsonLd } from "@/lib/pageLoader";

const PAGE_PATH = "/investment-property-loan";

export async function generateMetadata(): Promise<Metadata> {
  const { settings, pageHeroSettings } = await loadPageData(PAGE_PATH);
  return buildPageMetadata(PAGE_PATH, pageHeroSettings, settings, {
    title: "Investment Property Loans & Equity Release | Mortgage Xperts",
    description:
      "Unlock equity from your current home to fund 100% of your investment property purchase. Compare 40+ lenders and structure your loan for maximum tax deductions.",
    keywords: [
      "investment property loan",
      "investment home loans",
      "equity release investment",
      "borrowing power investor",
      "investment property mortgage broker",
    ],
    imageAlt: "Investment Property Loans Australia",
  });
}

export default async function Page() {
  const { settings } = await loadPageData(PAGE_PATH);

  const jsonLd = buildJsonLd(
    "Investment Property Loans - Mortgage Xperts",
    "Unlock equity from your home to fund 100% of your investment property purchase. Compare 40+ Australian lenders.",
    PAGE_PATH,
    settings,
    [
      { name: "Home", item: "https://mortgagexperts.com.au" },
      { name: "Investment Property Loan", item: `https://mortgagexperts.com.au${PAGE_PATH}` },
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
