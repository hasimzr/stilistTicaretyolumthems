import React from "react";
import { Metadata } from "next";
import { GetProductApiServer } from "@/Api/controllers/ProductController";
import ProductDetailClient from "@/components/product/ProductDetailClient";
import { notFound } from "next/navigation";
import { fetchGeneralSeo } from "@/utils/seo";
import SeoPreview from "@/components/common/SeoPreview";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const general = await fetchGeneralSeo();
  const brand = general.generalSeoTitle || "stlist";

  try {
    const response = await GetProductApiServer(id);
    if (response.status === 200) {
      const product = response.data;
      return {
        title: {
          absolute: `${product.title} - ${brand}`
        },
        description: product.description?.substring(0, 160).replace(/<[^>]*>?/gm, '') || `${product.title} detaylı bilgileri, fiyatı ve özellikleri.`,
        openGraph: {
          images: product.images?.[0]?.imgName
            ? [product.images[0].imgName]
            : product.img?.[0]
            ? [product.img[0]]
            : [],
        },
      };
    }
  } catch (error) {
    console.error("Metadata generation error:", error);
  }

  return {
    title: {
      absolute: `Ürün Detayı - ${brand}`
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;

  let product = null;
  let generalSeoData = null;
  try {
    const [response, genSeo] = await Promise.all([
      GetProductApiServer(id),
      fetchGeneralSeo()
    ]);
    if (response.status === 200) {
      product = response.data;
    }
    generalSeoData = genSeo;
  } catch (error) {
    console.error("Product fetching error:", error);
  }

  if (!product) {
    notFound();
  }

  return (
    <>
      <SeoPreview generalData={generalSeoData} />
      <ProductDetailClient initialProduct={product} />
    </>
  );
}
