import { Metadata } from "next";
import { headers } from "next/headers";
import { DEVELOPER_SITE } from "@/Api/ApiConstants";
import FAQContent from "./FAQContent";
import { getPageMetadata, fetchGeneralSeo } from "@/utils/seo";
import SeoPreview from "@/components/common/SeoPreview";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return await getPageMetadata("Sıkça Sorulan Sorular", "stlist Butik hakkında sık sorulan sorular. Kargo, sipariş takibi, ödeme seçenekleri, iade ve değişim süreçleri hakkında detaylı bilgi edinin.");
}

async function getFaqData() {
  try {
    const headerList = await headers();
    const host = headerList.get("host") || "";
    const origin = host.includes("localhost") ? "localhost" : host.replace("www.", "").split(":")[0];

    const res = await fetch("https://ticaretyolum.com/api/v1/public/theme/stilist/faq", {
      headers: {
        "Origin": `https://${origin}`,
        "Developer-Site": DEVELOPER_SITE,
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "Pragma": "no-cache",
        "Expires": "0",
      },
      cache: "no-store",
    });
    if (!res.ok) {
      console.warn(`FAQ API returned status: ${res.status}`);
      return null;
    }
    return await res.json();
  } catch (error) {
    console.error("Error fetching FAQ data from API:", error);
    return null;
  }
}

export default async function FAQPage() {
  const [faqData, generalSeo] = await Promise.all([
    getFaqData(),
    fetchGeneralSeo()
  ]);

  return (
    <>
      <SeoPreview generalData={generalSeo} />
      <FAQContent initialData={faqData} />
    </>
  );
}
