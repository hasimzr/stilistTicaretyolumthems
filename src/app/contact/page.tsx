import { Metadata } from "next";
import { headers } from "next/headers";
import { DEVELOPER_SITE } from "@/Api/ApiConstants";
import ContactClient from "./ContactClient";
import { getContactMetadata, fetchGeneralSeo, fetchContactSeo } from "@/utils/seo";
import SeoPreview from "@/components/common/SeoPreview";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return await getContactMetadata();
}

async function getContactData() {
  try {
    const headerList = await headers();
    const host = headerList.get("host") || "";
    const origin = host.includes("localhost") ? "localhost" : host.replace("www.", "").split(":")[0];

    const res = await fetch("https://ticaretyolum.com/api/v1/public/theme/stilist/contact", {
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
      console.warn(`Contact API returned status: ${res.status}`);
      return null;
    }
    return await res.json();
  } catch (error) {
    console.error("Error fetching Contact data from API:", error);
    return null;
  }
}

export default async function ContactPage() {
  const [contactData, generalSeo, contactSeo] = await Promise.all([
    getContactData(),
    fetchGeneralSeo(),
    fetchContactSeo()
  ]);

  return (
    <>
      <SeoPreview generalData={generalSeo} contactData={contactSeo} />
      <ContactClient initialData={contactData} />
    </>
  );
}
