import type { Metadata } from "next";
import { ClientPage } from "./ClientPage";
import { loadPageData, buildPageMetadata, buildJsonLd } from "@/lib/pageLoader";

const PAGE_PATH = "/first-home-buyers";

export async function generateMetadata(): Promise<Metadata> {
  const { settings, pageHeroSettings } = await loadPageData(PAGE_PATH);
  return buildPageMetadata(PAGE_PATH, pageHeroSettings, settings, {
    title: "First Home Buyer Loans | 5% Deposit & Grants Assistance | Mortgage Xperts",
    description:
      "Buy your first Australian home with as little as a 5% deposit and zero LMI. Compare 40+ lenders and unlock first home buyer grants with Mortgage Xperts.",
    keywords: [
      "first home buyers",
      "first home loan",
      "first home guarantee 5 deposit",
      "first home owner grant",
      "first home mortgage broker",
    ],
    imageAlt: "First Home Buyer Loans Australia",
  });
}

export default async function Page() {
  const { settings } = await loadPageData(PAGE_PATH);

  const jsonLd = buildJsonLd(
    "First Home Buyer Loans - Mortgage Xperts",
    "Buy your first Australian home with as little as a 5% deposit and zero LMI. Compare 40+ lenders with Mortgage Xperts.",
    PAGE_PATH,
    settings,
    [
      { name: "Home", item: "https://mortgagexperts.com.au" },
      { name: "First Home Buyers", item: `https://mortgagexperts.com.au${PAGE_PATH}` },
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
