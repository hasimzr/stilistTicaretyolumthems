import React from "react";
import { Metadata } from "next";
import { AllProductApiServer, ProductApiServer } from "@/Api/controllers/ProductController";
import { getAllCategoriesApiServer } from "@/Api/controllers/CategoryController";
import ProductsClient from "@/components/product/ProductsClient";
import { getProductsMetadata, fetchGeneralSeo, fetchProductsSeo } from "@/utils/seo";
import SeoPreview from "@/components/common/SeoPreview";

interface PageProps {
  searchParams: Promise<{ category?: string; subcategory?: string; page?: string }>;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const params = await searchParams;
  return await getProductsMetadata(params.category);
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const categoryId = params.category;
  const subcategoryId = params.subcategory;
  const page = parseInt(params.page || "1");

  let initialProducts = [];
  let categories = [];
  let hasMore = true;
  let generalSeoData: any = null;
  let productsSeoData: any = null;

  try {
    const [categoriesRes, genSeo, prodSeo] = await Promise.all([
      getAllCategoriesApiServer(),
      fetchGeneralSeo(),
      fetchProductsSeo()
    ]);
    categories = categoriesRes.data || [];
    generalSeoData = genSeo;
    productsSeoData = prodSeo;

    let productsRes;
    if (categoryId || subcategoryId) {
      const filterData = {
        categoryId: categoryId ? Number(categoryId) : null,
        subcategoryId: subcategoryId ? Number(subcategoryId) : null,
      };
      productsRes = await ProductApiServer(filterData, page, 10);
    } else {
      productsRes = await AllProductApiServer(page, 10);
    }

    if (productsRes) {
      const resData = productsRes.data || {};
      initialProducts = resData.data || [];
      const totalPagesResp: number | undefined = resData.totalPages;
      const currentPageResp: number = resData.currentPage ?? page;

      if (typeof totalPagesResp === "number") {
        hasMore = currentPageResp < totalPagesResp;
      } else {
        hasMore = initialProducts.length >= 10;
      }
    }
  } catch (error) {
    console.error("Products server-side data fetching error:", error);
  }

  return (
    <>
      <SeoPreview generalData={generalSeoData} productsData={productsSeoData} />
      <ProductsClient
        initialProducts={initialProducts}
        categories={categories}
        initialHasMore={hasMore}
      />
    </>
  );
}
