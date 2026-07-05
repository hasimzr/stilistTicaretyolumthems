import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";

export const dynamic = "force-dynamic";
import ClientProviders from "@/components/layout/ClientProviders";
import ApiProvider from "@/Api/ApiProvider";
import { Toaster } from "react-hot-toast";
import { headers } from "next/headers";
import { DEVELOPER_SITE } from "@/Api/ApiConstants";
import "../index.css";
import "../App.css";

const inter = Inter({ subsets: ["latin"] });

async function fetchThemeData() {
    let siteName = "Zmrelektronik";
    let favicon = "/favicon.jpg";
    let logo = "";

    try {
        const headerList = await headers();
        const host = headerList.get("host") || "";
        const origin = host.includes("localhost") ? "localhost" : host.replace("www.", "").split(":")[0];

        const res = await fetch("https://ticaretyolum.com/api/v1/public/theme/stilist/logo-and-name", {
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
            const data = await res.json();
            if (data) {
                if (data.SiteName) siteName = data.SiteName;
                if (data.Favicon) favicon = data.Favicon;
                if (data.Logo) logo = data.Logo;
            }
        }
    } catch (e) {
        console.error("Failed to fetch theme info:", e);
    }
    return { SiteName: siteName, Favicon: favicon, Logo: logo };
}

async function fetchColorData() {
    let colors = {
        sitePrimaryColor: "#2d2d2d",
        siteSecconderyColor: "#b76e79",
        siteSuccessColor: "#6b9e7d",
        siteDangerColor: "#c97070",
        backgroundColorPrimary: "#1a1a2e",
        backgroundColorSecondery: "#f7f5f0"
    };

    try {
        const headerList = await headers();
        const host = headerList.get("host") || "";
        const origin = host.includes("localhost") ? "localhost" : host.replace("www.", "").split(":")[0];

        const res = await fetch("https://ticaretyolum.com/api/v1/public/theme/stilist/colorTemplate", {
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
            const data = await res.json();
            if (data) {
                if (data.sitePrimaryColor) colors.sitePrimaryColor = data.sitePrimaryColor;
                if (data.siteSecconderyColor) colors.siteSecconderyColor = data.siteSecconderyColor;
                if (data.siteSuccessColor) colors.siteSuccessColor = data.siteSuccessColor;
                if (data.siteDangerColor) colors.siteDangerColor = data.siteDangerColor;
                if (data.backgroundColorPrimary) colors.backgroundColorPrimary = data.backgroundColorPrimary;
                if (data.backgroundColorSecondery) colors.backgroundColorSecondery = data.backgroundColorSecondery;
            }
        }
    } catch (e) {
        console.error("Failed to fetch color info:", e);
    }
    return colors;
}

async function fetchWhatsAppIconData() {
    let whatsappData = {
        whatsappIconIsShow: "true",
        whatsappIconLink: "https://wa.me/905447267947"
    };

    try {
        const headerList = await headers();
        const host = headerList.get("host") || "";
        const origin = host.includes("localhost") ? "localhost" : host.replace("www.", "").split(":")[0];

        const res = await fetch("https://ticaretyolum.com/api/v1/public/theme/stilist/whatsappIcon", {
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
            const data = await res.json();
            if (data) {
                if (data.whatsappIconIsShow !== undefined) whatsappData.whatsappIconIsShow = data.whatsappIconIsShow;
                if (data.whatsappIconLink) whatsappData.whatsappIconLink = data.whatsappIconLink;
            }
        }
    } catch (e) {
        console.error("Failed to fetch WhatsApp icon info:", e);
    }
    return whatsappData;
}

async function fetchTapInfoBarData() {
    const fallback = {
        tapınfoBarIsShow: "true",
        topInfoBarBgColor: "#1a1a2e",
        topInfoBarTextColor: "#ffffffcc",
        topInfoBarItems: [
            {
                itemText_0: "✦ Aynı Gün Kargo",
                itemLink_0: ""
            },
            {
                itemText_1: "Orijinal Ürün Garantisi",
                itemLink_1: ""
            },
            {
                itemText_2: "7/24 Teknik Destek ✦",
                itemLink_2: ""
            }
        ]
    };

    try {
        const headerList = await headers();
        const host = headerList.get("host") || "";
        const origin = host.includes("localhost") ? "localhost" : host.replace("www.", "").split(":")[0];

        const res = await fetch("https://ticaretyolum.com/api/v1/public/theme/stilist/tapInfoBar", {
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
            const data = await res.json();
            if (data && typeof data === 'object' && Object.keys(data).length > 0) {
                return {
                    tapınfoBarIsShow: data.tapınfoBarIsShow !== undefined ? String(data.tapınfoBarIsShow) : fallback.tapınfoBarIsShow,
                    topInfoBarBgColor: data.topInfoBarBgColor || fallback.topInfoBarBgColor,
                    topInfoBarTextColor: data.topInfoBarTextColor || fallback.topInfoBarTextColor,
                    topInfoBarItems: data.topInfoBarItems !== undefined && Array.isArray(data.topInfoBarItems) ? data.topInfoBarItems : fallback.topInfoBarItems
                };
            }
        }
    } catch (e) {
        console.error("Failed to fetch tapInfoBar info:", e);
    }
    return fallback;
}

async function fetchFooterData() {
    let footerData = null;
    try {
        const headerList = await headers();
        const host = headerList.get("host") || "";
        const origin = host.includes("localhost") ? "localhost" : host.replace("www.", "").split(":")[0];

        const res = await fetch("https://ticaretyolum.com/api/v1/public/theme/stilist/footer", {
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
            footerData = await res.json();
        }
    } catch (e) {
        console.error("Failed to fetch footer info:", e);
    }
    return footerData;
}

async function fetchContractsData() {
    let contractsData = null;
    try {
        const headerList = await headers();
        const host = headerList.get("host") || "";
        const origin = host.includes("localhost") ? "localhost" : host.replace("www.", "").split(":")[0];

        const res = await fetch("https://ticaretyolum.com/api/v1/public/theme/stilist/contracts", {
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
            contractsData = await res.json();
        }
    } catch (e) {
        console.error("Failed to fetch contracts info:", e);
    }
    return contractsData;
}


import { fetchGeneralSeo, getBaseUrl } from "@/utils/seo";

export async function generateMetadata(): Promise<Metadata> {
    const themeData = await fetchThemeData();
    const generalSeo = await fetchGeneralSeo();
    const brand = generalSeo.generalSeoTitle || themeData.SiteName || "stlist";
    const baseUrl = await getBaseUrl();

    return {
        title: {
            default: brand,
            template: `%s - ${brand}`
        },
        description: generalSeo.generalSeoMetaDescription || `${themeData.SiteName} - Elektronik Bileşen & Geliştirme Kartları`,
        keywords: generalSeo.generalSeoMetaKeyWord
            ? generalSeo.generalSeoMetaKeyWord.split(",").map(k => k.trim())
            : ["elektronik bileşen", "arduino", "raspberry pi", "sensörler", "geliştirme kartları", "robotik", "mühendislik"],
        alternates: {
            canonical: baseUrl,
        },
        openGraph: {
            title: `${themeData.SiteName} - Elektronik Bileşen & Geliştirme Kartları`,
            description: "Arduino, Raspberry Pi ve binlerce elektronik modül için en doğru adres. Hızlı kargo ve teknik destekle yanınızdayız.",
            url: baseUrl,
            siteName: themeData.SiteName,
            locale: 'tr_TR',
            type: 'website',
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },
        verification: {
            google: 'google-site-verification-id',
        },
        icons: {
            icon: themeData.Favicon,
            apple: '/apple-touch-icon.png',
        },
    };
}

export default async function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const initialThemeData = await fetchThemeData();
    const initialColorData = await fetchColorData();
    const initialWhatsAppIconData = await fetchWhatsAppIconData();
    const initialTapInfoBarData = await fetchTapInfoBarData();
    const initialFooterData = await fetchFooterData();
    const initialContractsData = await fetchContractsData();
    const baseUrl = await getBaseUrl();

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: initialThemeData.SiteName || 'Zmrelektronik',
        image: initialThemeData.Logo || `${baseUrl}/logo.png`,
        '@id': baseUrl,
        url: baseUrl,
        telephone: initialFooterData?.footerPhoneText || '+908500000000',
        address: {
            '@type': 'PostalAddress',
            streetAddress: initialFooterData?.footerAddressText || 'Merkez Mah. No:1',
            addressLocality: 'Istanbul',
            postalCode: '34000',
            addressCountry: 'TR',
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: 41.0082,
            longitude: 28.9784,
        },
        openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday'
            ],
            opens: '09:00',
            closes: '18:00',
        }
    };

    return (
        <html lang="tr" suppressHydrationWarning>
            <head>
                <link id="Favicon" data-id="Favicon" rel="icon" href={initialThemeData.Favicon || "/favicon.jpg"} />
                <style id="ThemeColors">
                    {`
                    :root {
                        --color-primary: ${initialColorData.sitePrimaryColor};
                        --color-accent: ${initialColorData.siteSecconderyColor};
                        --color-success: ${initialColorData.siteSuccessColor};
                        --color-danger: ${initialColorData.siteDangerColor};
                        --color-bg-primary: ${initialColorData.backgroundColorPrimary};
                        --color-bg-secondary: ${initialColorData.backgroundColorSecondery};
                    }
                    `}
                </style>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </head>
            <body className={inter.className} suppressHydrationWarning>
                <div id="root">
                    <ApiProvider>
                        <ClientProviders initialThemeData={initialThemeData} initialColorData={initialColorData}>
                            <Toaster position="top-right" reverseOrder={false} />
                            <Navbar initialTapInfoBarData={initialTapInfoBarData} />
                            {children}
                            <WhatsAppButton initialData={initialWhatsAppIconData} />
                            <Footer initialData={initialFooterData} initialContractsData={initialContractsData} />
                        </ClientProviders>
                    </ApiProvider>
                </div>
            </body>
        </html>
    );
}
