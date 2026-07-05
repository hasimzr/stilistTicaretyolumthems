"use client";

import React, { useState, useEffect } from "react";

interface SeoPreviewProps {
  generalData: any;
  homeData?: any;
  aboutData?: any;
  productsData?: any;
  contactData?: any;
}

export default function SeoPreview({
  generalData: initialGeneralData,
  homeData: initialHomeData,
  aboutData: initialAboutData,
  productsData: initialProductsData,
  contactData: initialContactData,
}: SeoPreviewProps) {
  const [general, setGeneral] = useState(initialGeneralData || {});
  const [home, setHome] = useState(initialHomeData || {});
  const [about, setAbout] = useState(initialAboutData || {});
  const [products, setProducts] = useState(initialProductsData || {});
  const [contact, setContact] = useState(initialContactData || {});

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === "THEME_UPDATE") {
        const { objectId, value } = event.data;

        // 1. General SEO fields
        if (objectId === "generalSeoTitle" || objectId === "generalSeoMetaDescription" || objectId === "generalSeoMetaKeyWord") {
          setGeneral((prev: any) => ({ ...prev, [objectId]: value }));
          if (objectId === "generalSeoTitle") {
            const parts = document.title.split(" - ");
            if (parts.length > 1) {
              parts[parts.length - 1] = value;
              document.title = parts.join(" - ");
            } else {
              document.title = value;
            }
          }
        }

        // 2. Home Page SEO fields
        if (objectId === "hamePageTitle" || objectId === "hamePageMetaDescription" || objectId === "hamePageMetaKeyWord") {
          setHome((prev: any) => ({ ...prev, [objectId]: value }));
          if (objectId === "hamePageTitle") {
            const parts = document.title.split(" - ");
            if (parts.length > 1) {
              parts[0] = value;
              document.title = parts.join(" - ");
            } else {
              document.title = value;
            }
          }
        }

        // 3. About Page SEO fields
        if (objectId === "AboutUsSeoTitle" || objectId === "AboutUsSeoMetaDescription" || objectId === "AboutUsSeoMetaKeyWord") {
          setAbout((prev: any) => ({ ...prev, [objectId]: value }));
          if (objectId === "AboutUsSeoTitle") {
            const parts = document.title.split(" - ");
            if (parts.length > 1) {
              parts[0] = value;
              document.title = parts.join(" - ");
            } else {
              document.title = value;
            }
          }
        }

        // 4. Products Page SEO fields
        if (
          objectId === "productsPageTitle" ||
          objectId === "productsPageMetaDescription" ||
          objectId === "productsPageMetaKeyWord" ||
          objectId === "productsPageSeoTitle" ||
          objectId === "productsPageSeoMetaDescription" ||
          objectId === "productsPageSeoMetaKeyWord" ||
          objectId === "productsSeoTitle" ||
          objectId === "productsSeoMetaDescription" ||
          objectId === "productsSeoMetaKeyWord"
        ) {
          let normalizedKey = objectId;
          if (objectId.includes("Title")) normalizedKey = "productsPageTitle";
          if (objectId.includes("Description")) normalizedKey = "productsPageMetaDescription";
          if (objectId.includes("KeyWord") || objectId.includes("Keywords")) normalizedKey = "productsPageMetaKeyWord";

          setProducts((prev: any) => ({ ...prev, [normalizedKey]: value }));
          if (normalizedKey === "productsPageTitle") {
            const parts = document.title.split(" - ");
            if (parts.length > 1) {
              parts[0] = value;
              document.title = parts.join(" - ");
            } else {
              document.title = value;
            }
          }
        }

        // 5. Contact Page SEO fields
        if (
          objectId === "contactPageSeoTitle" ||
          objectId === "contactPageSeoMetaDescription" ||
          objectId === "contactPageSeoMetaKeyWord" ||
          objectId === "contactPageSeoMetaKeywords"
        ) {
          let normalizedKey = objectId;
          if (objectId.includes("Title")) normalizedKey = "contactPageSeoTitle";
          if (objectId.includes("Description")) normalizedKey = "contactPageSeoMetaDescription";
          if (objectId.includes("KeyWord") || objectId.includes("Keywords")) normalizedKey = "contactPageSeoMetaKeyWord";

          setContact((prev: any) => ({ ...prev, [normalizedKey]: value }));
          if (normalizedKey === "contactPageSeoTitle") {
            const parts = document.title.split(" - ");
            if (parts.length > 1) {
              parts[0] = value;
              document.title = parts.join(" - ");
            } else {
              document.title = value;
            }
          }
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <div style={{ display: "none" }} aria-hidden="true">
      {/* General SEO bindings */}
      <div data-id="generalSeoTitle">{general.generalSeoTitle}</div>
      <div data-id="generalSeoMetaDescription">{general.generalSeoMetaDescription}</div>
      <div data-id="generalSeoMetaKeyWord">{general.generalSeoMetaKeyWord}</div>

      {/* Home Page SEO bindings */}
      {initialHomeData && (
        <>
          <div data-id="hamePageTitle">{home.hamePageTitle}</div>
          <div data-id="hamePageMetaDescription">{home.hamePageMetaDescription}</div>
          <div data-id="hamePageMetaKeyWord">{home.hamePageMetaKeyWord}</div>
        </>
      )}

      {/* About Page SEO bindings */}
      {initialAboutData && (
        <>
          <div data-id="AboutUsSeoTitle">{about.AboutUsSeoTitle}</div>
          <div data-id="AboutUsSeoMetaDescription">{about.AboutUsSeoMetaDescription}</div>
          <div data-id="AboutUsSeoMetaKeyWord">{about.AboutUsSeoMetaKeyWord}</div>
        </>
      )}

      {/* Products Page SEO bindings */}
      {initialProductsData && (
        <>
          <div data-id="productsPageTitle">{products.productsPageTitle}</div>
          <div data-id="productsPageMetaDescription">{products.productsPageMetaDescription}</div>
          <div data-id="productsPageMetaKeyWord">{products.productsPageMetaKeyWord}</div>
          
          <div data-id="productsPageSeoTitle">{products.productsPageTitle}</div>
          <div data-id="productsPageSeoMetaDescription">{products.productsPageMetaDescription}</div>
          <div data-id="productsPageSeoMetaKeyWord">{products.productsPageMetaKeyWord}</div>
          <div data-id="productsSeoTitle">{products.productsPageTitle}</div>
          <div data-id="productsSeoMetaDescription">{products.productsPageMetaDescription}</div>
          <div data-id="productsSeoMetaKeyWord">{products.productsPageMetaKeyWord}</div>
        </>
      )}

      {/* Contact Page SEO bindings */}
      {initialContactData && (
        <>
          <div data-id="contactPageSeoTitle">{contact.contactPageSeoTitle}</div>
          <div data-id="contactPageSeoMetaDescription">{contact.contactPageSeoMetaDescription}</div>
          <div data-id="contactPageSeoMetaKeyWord">{contact.contactPageSeoMetaKeyWord}</div>
        </>
      )}
    </div>
  );
}
