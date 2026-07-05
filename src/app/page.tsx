import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import GridBanners from "@/components/common/GridBanners";
import CategorySlider from "@/components/common/CategorySlider";
import HomeFeaturedProducts from "@/components/home/HomeFeaturedProducts";
import WhyUs from "@/components/home/WhyUs";
import ToSetInMotion from "@/components/home/ToSetInMotion";
import { AllProductApiServer } from "@/Api/controllers/ProductController";
import { getAllCategoriesWithImgApiServer, getAllCategoriesApiServer } from "@/Api/controllers/CategoryController";
import { headers } from "next/headers";
import { DEVELOPER_SITE } from "@/Api/ApiConstants";

import { Metadata } from "next";
import { getHomeMetadata, fetchGeneralSeo, fetchHomeSeo } from "@/utils/seo";
import SeoPreview from "@/components/common/SeoPreview";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return await getHomeMetadata();
}

async function fetchGridBannersData() {
  let gridData = null;
  try {
    const headerList = await headers();
    const host = headerList.get("host") || "";
    const origin = host.includes("localhost") ? "localhost" : host.replace("www.", "").split(":")[0];

    const res = await fetch("https://ticaretyolum.com/api/v1/public/theme/stilist/gridBanner", {
      headers: {
        "Origin": `https://${origin}`,
        "Developer-Site": DEVELOPER_SITE,
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "Pragma": "no-cache",
        "Expires": "0",
      },
      cache: "no-store"
    });
    if (res.ok) {
      gridData = await res.json();
    }
  } catch (e) {
    console.error("Failed to fetch grid banners info:", e);
  }
  return gridData;
}

async function fetchHomePageTitleData() {
  let titleData = null;
  try {
    const headerList = await headers();
    const host = headerList.get("host") || "";
    const origin = host.includes("localhost") ? "localhost" : host.replace("www.", "").split(":")[0];

    const res = await fetch("https://ticaretyolum.com/api/v1/public/theme/stilist/homePageTitle", {
      headers: {
        "Origin": `https://${origin}`,
        "Developer-Site": DEVELOPER_SITE,
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "Pragma": "no-cache",
        "Expires": "0",
      },
      cache: "no-store"
    });
    if (res.ok) {
      titleData = await res.json();
    }
  } catch (e) {
    console.error("Failed to fetch home page title info:", e);
  }
  return titleData;
}

async function fetchWhyUsData() {
  let whyUsData = null;
  try {
    const headerList = await headers();
    const host = headerList.get("host") || "";
    const origin = host.includes("localhost") ? "localhost" : host.replace("www.", "").split(":")[0];

    const res = await fetch("https://ticaretyolum.com/api/v1/public/theme/stilist/whyUs", {
      headers: {
        "Origin": `https://${origin}`,
        "Developer-Site": DEVELOPER_SITE,
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "Pragma": "no-cache",
        "Expires": "0",
      },
      cache: "no-store"
    });
    if (res.ok) {
      whyUsData = await res.json();
    }
  } catch (e) {
    console.error("Failed to fetch why us info:", e);
  }
  return whyUsData;
}

async function fetchToSetInMotionData() {
  let toSetInMotionData = null;
  try {
    const headerList = await headers();
    const host = headerList.get("host") || "";
    const origin = host.includes("localhost") ? "localhost" : host.replace("www.", "").split(":")[0];

    const res = await fetch("https://ticaretyolum.com/api/v1/public/theme/stilist/toSetInMotion", {
      headers: {
        "Origin": `https://${origin}`,
        "Developer-Site": DEVELOPER_SITE,
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "Pragma": "no-cache",
        "Expires": "0",
      },
      cache: "no-store"
    });
    if (res.ok) {
      toSetInMotionData = await res.json();
    }
  } catch (e) {
    console.error("Failed to fetch to set in motion info:", e);
  }
  return toSetInMotionData;
}

export default async function Home() {
  let bestSellers: any[] = [];
  let categories: any[] = [];
  let categoriesWithImg: any[] = [];
  let gridBannersData: any = null;
  let homePageTitleData: any = null;
  let whyUsData: any = null;
  let toSetInMotionData: any = null;
  let generalSeoData: any = null;
  let homeSeoData: any = null;

  try {
    const [productsRes, categoriesRes, categoriesWithImgRes, gridData, titleData, whyUs, toSetInMotion, genSeo, homeSeo] = await Promise.all([
      AllProductApiServer(1, 10),
      getAllCategoriesApiServer(),
      getAllCategoriesWithImgApiServer(),
      fetchGridBannersData(),
      fetchHomePageTitleData(),
      fetchWhyUsData(),
      fetchToSetInMotionData(),
      fetchGeneralSeo(),
      fetchHomeSeo()
    ]);

    gridBannersData = gridData;
    homePageTitleData = titleData;
    whyUsData = whyUs;
    toSetInMotionData = toSetInMotion;
    generalSeoData = genSeo;
    homeSeoData = homeSeo;

    const productsData = productsRes.data;
    bestSellers = productsData?.products ?? productsData?.data ?? (Array.isArray(productsData) ? productsData : []);

    const categoriesData = categoriesRes.data;
    categories = categoriesData?.categories ?? (Array.isArray(categoriesData) ? categoriesData : []);

    // Filter active categories for the slider
    const categoriesWithImgData = categoriesWithImgRes.data;
    const rawCategoriesWithImg = categoriesWithImgData?.categories ?? (Array.isArray(categoriesWithImgData) ? categoriesWithImgData : []);

    categoriesWithImg = Array.isArray(rawCategoriesWithImg)
      ? rawCategoriesWithImg.filter((c: any) => c.categoryStatus === 'ACTIVE')
      : [];

  } catch (error) {
    console.error("Home server-side data fetching error:", error);
  }

  return (
    <div className="min-h-screen bg-[#fdf8f5]">
      <SeoPreview generalData={generalSeoData} homeData={homeSeoData} />
      {/* SEO H1 Tag - Visually Hidden */}
      <h1 className="sr-only">Kadın Giyim & Aksesuar Butiği - Tarzınızı Yansıtan Parçalar</h1>

      {/* Hero Grid Banners */}
      <GridBanners initialData={gridBannersData} />

      {/* Categories */}
      <CategorySlider initialCategories={categoriesWithImg} initialTitleData={homePageTitleData} />

      {/* Featured Products - The star of the show */}
      <HomeFeaturedProducts products={bestSellers} categories={categories} initialTitleData={homePageTitleData} />


      {/* Why Choose Us? - Elegant & Minimal */}
      <WhyUs initialData={whyUsData} />

      {/* CTA Section - Premium & Dynamic */}
      <ToSetInMotion initialData={toSetInMotionData} />
    </div>
  );
}
