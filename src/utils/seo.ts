import { headers } from "next/headers";
import { DEVELOPER_SITE } from "@/Api/ApiConstants";
import { Metadata } from "next";
import { getAllCategoriesApiServer } from "@/Api/controllers/CategoryController";

export async function getBaseUrl(): Promise<string> {
  let host = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "";
  if (!host) {
    try {
      const headerList = await headers();
      host = headerList.get("host") || "";
    } catch (e) {
      // headers() may throw error in static page generation
    }
  }
  if (!host) {
    return "https://zmrelektronik.com"; // Fallback default
  }
  const cleanHost = host.replace(/^https?:\/\//, "");
  const protocol = cleanHost.includes("localhost") || cleanHost.includes("127.0.0.1") ? "http" : "https";
  return `${protocol}://${cleanHost}`;
}

export interface GeneralSeoData {
  generalSeoTitle?: string;
  generalSeoMetaDescription?: string;
  generalSeoMetaKeyWord?: string;
}

export interface HomeSeoData {
  hamePageTitle?: string;
  hamePageMetaDescription?: string;
  hamePageMetaKeyWord?: string;
}

export interface AboutSeoData {
  AboutUsSeoTitle?: string;
  AboutUsSeoMetaDescription?: string;
  AboutUsSeoMetaKeyWord?: string;
}

export interface ProductsSeoData {
  productsPageTitle?: string;
  productsPageMetaDescription?: string;
  productsPageMetaKeyWord?: string;
}

export interface ContactSeoData {
  contactPageSeoTitle?: string;
  contactPageSeoMetaDescription?: string;
  contactPageSeoMetaKeyWord?: string;
}

export async function fetchGeneralSeo(): Promise<GeneralSeoData> {
  const fallback: GeneralSeoData = {
    generalSeoTitle: "stlist",
    generalSeoMetaDescription: "stlist Butik - En tarz kadın giyim ürünleri ve aksesuarlar",
    generalSeoMetaKeyWord: "kadın giyim, butik, moda, elbiseler, stlist"
  };

  try {
    const headerList = await headers();
    const host = headerList.get("host") || "";
    const origin = host.includes("localhost") ? "localhost" : host.replace("www.", "").split(":")[0];

    const res = await fetch("https://ticaretyolum.com/api/v1/public/theme/stilist/generalTitleAndMateTag", {
      headers: {
        "Origin": `https://${origin}`,
        "Developer-Site": DEVELOPER_SITE,
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "Pragma": "no-cache",
        "Expires": "0",
      },
      cache: "no-store",
    });

    if (res.ok) {
      const data = await res.json();
      if (data && typeof data === 'object') {
        return {
          generalSeoTitle: data.generalSeoTitle || fallback.generalSeoTitle,
          generalSeoMetaDescription: data.generalSeoMetaDescription || fallback.generalSeoMetaDescription,
          generalSeoMetaKeyWord: data.generalSeoMetaKeyWord || fallback.generalSeoMetaKeyWord,
        };
      }
    }
  } catch (error) {
    console.error("Error fetching general SEO:", error);
  }
  return fallback;
}

export async function fetchHomeSeo(): Promise<HomeSeoData> {
  const fallback: HomeSeoData = {
    hamePageTitle: "Ana Sayfa",
    hamePageMetaDescription: "stlist Butik - En tarz kadın giyim ürünleri",
    hamePageMetaKeyWord: "kadın giyim, butik, moda, elbiseler"
  };

  try {
    const headerList = await headers();
    const host = headerList.get("host") || "";
    const origin = host.includes("localhost") ? "localhost" : host.replace("www.", "").split(":")[0];

    const res = await fetch("https://ticaretyolum.com/api/v1/public/theme/stilist/hamePageTitleAndMateTag", {
      headers: {
        "Origin": `https://${origin}`,
        "Developer-Site": DEVELOPER_SITE,
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "Pragma": "no-cache",
        "Expires": "0",
      },
      cache: "no-store",
    });

    if (res.ok) {
      const data = await res.json();
      if (data && typeof data === 'object') {
        return {
          hamePageTitle: data.hamePageTitle || fallback.hamePageTitle,
          hamePageMetaDescription: data.hamePageMetaDescription || fallback.hamePageMetaDescription,
          hamePageMetaKeyWord: data.hamePageMetaKeyWord || fallback.hamePageMetaKeyWord,
        };
      }
    }
  } catch (error) {
    console.error("Error fetching home SEO:", error);
  }
  return fallback;
}

export async function fetchAboutSeo(): Promise<AboutSeoData> {
  const fallback: AboutSeoData = {
    AboutUsSeoTitle: "Hakkımızda",
    AboutUsSeoMetaDescription: "stlist Butik - Hikayemiz, değerlerimiz ve modern kadının gardırobuna zarafet katan felsefemiz.",
    AboutUsSeoMetaKeyWord: "butik hikayesi, stlist, kadın giyim"
  };

  try {
    const headerList = await headers();
    const host = headerList.get("host") || "";
    const origin = host.includes("localhost") ? "localhost" : host.replace("www.", "").split(":")[0];

    const res = await fetch("https://ticaretyolum.com/api/v1/public/theme/stilist/aboutUsTitleAndMateTag", {
      headers: {
        "Origin": `https://${origin}`,
        "Developer-Site": DEVELOPER_SITE,
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "Pragma": "no-cache",
        "Expires": "0",
      },
      cache: "no-store",
    });

    if (res.ok) {
      const data = await res.json();
      if (data && typeof data === 'object') {
        return {
          AboutUsSeoTitle: data.AboutUsSeoTitle || fallback.AboutUsSeoTitle,
          AboutUsSeoMetaDescription: data.AboutUsSeoMetaDescription || fallback.AboutUsSeoMetaDescription,
          AboutUsSeoMetaKeyWord: data.AboutUsSeoMetaKeyWord || fallback.AboutUsSeoMetaKeyWord,
        };
      }
    }
  } catch (error) {
    console.error("Error fetching about SEO:", error);
  }
  return fallback;
}

export async function fetchProductsSeo(): Promise<ProductsSeoData> {
  const fallback: ProductsSeoData = {
    productsPageTitle: "Tüm Ürünler",
    productsPageMetaDescription: "stlist Butik'teki tüm ürünleri, elbiseleri ve aksesuarları keşfedin.",
    productsPageMetaKeyWord: "tüm ürünler, kadın giyim, elbiseler"
  };

  try {
    const headerList = await headers();
    const host = headerList.get("host") || "";
    const origin = host.includes("localhost") ? "localhost" : host.replace("www.", "").split(":")[0];

    const res = await fetch("https://ticaretyolum.com/api/v1/public/theme/stilist/productsPageTitleAndMateTag", {
      headers: {
        "Origin": `https://${origin}`,
        "Developer-Site": DEVELOPER_SITE,
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "Pragma": "no-cache",
        "Expires": "0",
      },
      cache: "no-store",
    });

    if (res.ok) {
      const data = await res.json();
      if (data && typeof data === 'object') {
        const title = data.productsPageTitle || data.productsPageSeoTitle || data.productsSeoTitle || data.title;
        const description = data.productsPageMetaDescription || data.productsPageSeoMetaDescription || data.productsSeoMetaDescription || data.description;
        const keywords = data.productsPageMetaKeyWord || data.productsPageSeoMetaKeyWord || data.productsSeoMetaKeyWord || data.keywords;
        return {
          productsPageTitle: title || fallback.productsPageTitle,
          productsPageMetaDescription: description || fallback.productsPageMetaDescription,
          productsPageMetaKeyWord: keywords || fallback.productsPageMetaKeyWord,
        };
      }
    }
  } catch (error) {
    console.error("Error fetching products SEO:", error);
  }
  return fallback;
}

export async function getHomeMetadata(): Promise<Metadata> {
  const [general, home] = await Promise.all([
    fetchGeneralSeo(),
    fetchHomeSeo()
  ]);

  const title = home.hamePageTitle && general.generalSeoTitle
    ? `${home.hamePageTitle} - ${general.generalSeoTitle}`
    : (home.hamePageTitle || general.generalSeoTitle || "stlist Butik");

  const description = home.hamePageMetaDescription || general.generalSeoMetaDescription;
  const keywords = [
    ...(home.hamePageMetaKeyWord ? home.hamePageMetaKeyWord.split(",").map(k => k.trim()) : []),
    ...(general.generalSeoMetaKeyWord ? general.generalSeoMetaKeyWord.split(",").map(k => k.trim()) : [])
  ].filter((value, index, self) => self.indexOf(value) === index && value !== "");

  return {
    title: {
      absolute: title
    },
    description,
    keywords,
  };
}

export async function getAboutMetadata(): Promise<Metadata> {
  const [general, about] = await Promise.all([
    fetchGeneralSeo(),
    fetchAboutSeo()
  ]);

  const title = about.AboutUsSeoTitle && general.generalSeoTitle
    ? `${about.AboutUsSeoTitle} - ${general.generalSeoTitle}`
    : (about.AboutUsSeoTitle || general.generalSeoTitle || "Hakkımızda");

  const description = about.AboutUsSeoMetaDescription || general.generalSeoMetaDescription;
  const keywords = [
    ...(about.AboutUsSeoMetaKeyWord ? about.AboutUsSeoMetaKeyWord.split(",").map(k => k.trim()) : []),
    ...(general.generalSeoMetaKeyWord ? general.generalSeoMetaKeyWord.split(",").map(k => k.trim()) : [])
  ].filter((value, index, self) => self.indexOf(value) === index && value !== "");

  return {
    title: {
      absolute: title
    },
    description,
    keywords,
  };
}

export async function getProductsMetadata(categoryId?: string): Promise<Metadata> {
  const [general, products] = await Promise.all([
    fetchGeneralSeo(),
    fetchProductsSeo()
  ]);

  const brand = general.generalSeoTitle || "stlist";

  if (categoryId) {
    try {
      const resp = await getAllCategoriesApiServer();
      const categories = resp.data || [];
      const category = categories.find((c: any) => String(c.id) === String(categoryId));
      if (category) {
        return {
          title: {
            absolute: `${category.categoryName} - ${brand}`
          },
          description: `${category.categoryName} kategorisindeki en şık ve kaliteli ürünleri keşfedin.`,
          keywords: [
            category.categoryName,
            ...(general.generalSeoMetaKeyWord ? general.generalSeoMetaKeyWord.split(",").map(k => k.trim()) : [])
          ].filter((value, index, self) => self.indexOf(value) === index && value !== "")
        };
      }
    } catch (e) {
      console.error("Products category metadata error:", e);
    }
  }

  const title = products.productsPageTitle && brand
    ? `${products.productsPageTitle} - ${brand}`
    : (products.productsPageTitle || brand);

  const description = products.productsPageMetaDescription || general.generalSeoMetaDescription;
  const keywords = [
    ...(products.productsPageMetaKeyWord ? products.productsPageMetaKeyWord.split(",").map(k => k.trim()) : []),
    ...(general.generalSeoMetaKeyWord ? general.generalSeoMetaKeyWord.split(",").map(k => k.trim()) : [])
  ].filter((value, index, self) => self.indexOf(value) === index && value !== "");

  return {
    title: {
      absolute: title
    },
    description,
    keywords,
  };
}

export async function getPageMetadata(pageName: string, defaultDesc?: string): Promise<Metadata> {
  const general = await fetchGeneralSeo();
  const brand = general.generalSeoTitle || "stlist";
  return {
    title: {
      absolute: `${pageName} - ${brand}`
    },
    description: defaultDesc || general.generalSeoMetaDescription,
    keywords: general.generalSeoMetaKeyWord ? general.generalSeoMetaKeyWord.split(",").map(k => k.trim()) : [],
  };
}

export async function fetchContactSeo(): Promise<ContactSeoData> {
  const fallback: ContactSeoData = {
    contactPageSeoTitle: "İletişim",
    contactPageSeoMetaDescription: "stlist Butik ile iletişime geçin. Adres, telefon, e-posta bilgilerimiz.",
    contactPageSeoMetaKeyWord: "iletişim, stlist, butik"
  };

  try {
    const headerList = await headers();
    const host = headerList.get("host") || "";
    const origin = host.includes("localhost") ? "localhost" : host.replace("www.", "").split(":")[0];

    const res = await fetch("https://ticaretyolum.com/api/v1/public/theme/stilist/contactPageTitleAndMateTag", {
      headers: {
        "Origin": `https://${origin}`,
        "Developer-Site": DEVELOPER_SITE,
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "Pragma": "no-cache",
        "Expires": "0",
      },
      cache: "no-store",
    });

    if (res.ok) {
      const data = await res.json();
      if (data && typeof data === 'object') {
        const title = data.contactPageSeoTitle || data.contactSeoTitle || data.title;
        const description = data.contactPageSeoMetaDescription || data.contactSeoMetaDescription || data.description;
        const keywords = data.contactPageSeoMetaKeyWord || data.contactSeoMetaKeyWord || data.contactPageSeoMetaKeyWords || data.keywords;
        return {
          contactPageSeoTitle: title || fallback.contactPageSeoTitle,
          contactPageSeoMetaDescription: description || fallback.contactPageSeoMetaDescription,
          contactPageSeoMetaKeyWord: keywords || fallback.contactPageSeoMetaKeyWord,
        };
      }
    }
  } catch (error) {
    console.error("Error fetching contact SEO:", error);
  }
  return fallback;
}

export async function getContactMetadata(): Promise<Metadata> {
  const [general, contact] = await Promise.all([
    fetchGeneralSeo(),
    fetchContactSeo()
  ]);

  const brand = general.generalSeoTitle || "stlist";

  const title = contact.contactPageSeoTitle && brand
    ? `${contact.contactPageSeoTitle} - ${brand}`
    : (contact.contactPageSeoTitle || brand);

  const description = contact.contactPageSeoMetaDescription || general.generalSeoMetaDescription;
  const keywords = [
    ...(contact.contactPageSeoMetaKeyWord ? contact.contactPageSeoMetaKeyWord.split(",").map(k => k.trim()) : []),
    ...(general.generalSeoMetaKeyWord ? general.generalSeoMetaKeyWord.split(",").map(k => k.trim()) : [])
  ].filter((value, index, self) => self.indexOf(value) === index && value !== "");

  return {
    title: {
      absolute: title
    },
    description,
    keywords,
  };
}
