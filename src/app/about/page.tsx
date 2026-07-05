import { Metadata } from "next";
import { headers } from "next/headers";
import { DEVELOPER_SITE } from "@/Api/ApiConstants";
import AboutContent from "./AboutContent";
import { getAboutMetadata, fetchGeneralSeo, fetchAboutSeo } from "@/utils/seo";
import SeoPreview from "@/components/common/SeoPreview";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return await getAboutMetadata();
}

async function getAboutData() {
  try {
    const headerList = await headers();
    const host = headerList.get("host") || "";
    const origin = host.includes("localhost") ? "localhost" : host.replace("www.", "").split(":")[0];

    const res = await fetch("https://ticaretyolum.com/api/v1/public/theme/stilist/about", {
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
      console.warn(`About API returned status: ${res.status}`);
      return null;
    }
    return await res.json();
  } catch (error) {
    console.error("Error fetching About data from API:", error);
    return null;
  }
}

export default async function AboutPage() {
  const [aboutData, generalSeo, aboutSeo] = await Promise.all([
    getAboutData(),
    fetchGeneralSeo(),
    fetchAboutSeo()
  ]);

  return (
    <>
      <SeoPreview generalData={generalSeo} aboutData={aboutSeo} />
      <AboutContent initialData={aboutData} />
    </>
  );
}
