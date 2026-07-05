'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface ThemeData {
  Logo: string;
  SiteName: string;
  Favicon: string;
}

export interface ColorData {
  sitePrimaryColor: string;
  siteSecconderyColor: string;
  siteSuccessColor: string;
  siteDangerColor: string;
  backgroundColorPrimary: string;
  backgroundColorSecondery: string;
}

interface ThemeContextProps {
  themeData: ThemeData;
  themeColors: ColorData;
}

const ThemeContext = createContext<ThemeContextProps>({
  themeData: { Logo: "", SiteName: "Zmrelektronik", Favicon: "/favicon.jpg" },
  themeColors: {
    sitePrimaryColor: "#2d2d2d",
    siteSecconderyColor: "#b76e79",
    siteSuccessColor: "#6b9e7d",
    siteDangerColor: "#c97070",
    backgroundColorPrimary: "#1a1a2e",
    backgroundColorSecondery: "#f7f5f0"
  }
});

export const useTheme = () => useContext(ThemeContext);

export default function ThemePreviewProvider({
  children,
  initialData,
  initialColors
}: {
  children: React.ReactNode;
  initialData: ThemeData;
  initialColors: ColorData;
}) {
  const [themeData, setThemeData] = useState<ThemeData>(initialData);
  const [themeColors, setThemeColors] = useState<ColorData>(initialColors);

  // Apply initial colors on mount
  useEffect(() => {
    if (initialColors) {
      if (initialColors.sitePrimaryColor) {
        document.documentElement.style.setProperty('--color-primary', initialColors.sitePrimaryColor);
      }
      if (initialColors.siteSecconderyColor) {
        document.documentElement.style.setProperty('--color-accent', initialColors.siteSecconderyColor);
      }
      if (initialColors.siteSuccessColor) {
        document.documentElement.style.setProperty('--color-success', initialColors.siteSuccessColor);
      }
      if (initialColors.siteDangerColor) {
        document.documentElement.style.setProperty('--color-danger', initialColors.siteDangerColor);
      }
      if (initialColors.backgroundColorPrimary) {
        document.documentElement.style.setProperty('--color-bg-primary', initialColors.backgroundColorPrimary);
      }
      if (initialColors.backgroundColorSecondery) {
        document.documentElement.style.setProperty('--color-bg-secondary', initialColors.backgroundColorSecondery);
      }
    }
  }, [initialColors]);

  useEffect(() => {
    const handlePreviewMessage = (event: MessageEvent) => {
      console.log("Iframe received message:", event.data);

      // Dashboard'dan gelen 'THEME_UPDATE' mesajlarını yakala
      if (event.data?.type === 'THEME_UPDATE') {
        const { objectId, value } = event.data;
        console.log(`THEME_UPDATE matching event: objectId=${objectId}, value=${value}`);

        if (!objectId) return;

        // Direct DOM manipulation fallback for whatsappIconIsShow and whatsappIconLink
        if (objectId === "whatsappIconIsShow") {
          const whatsappBtn = document.getElementById("whatsappIconLink") || document.querySelector(`[data-id="whatsappIconLink"]`);
          if (whatsappBtn) {
            (whatsappBtn as HTMLElement).style.setProperty('display', (value === "true" || value === true) ? "flex" : "none", 'important');
          }
        }
        if (objectId === "whatsappIconLink") {
          const whatsappBtn = document.getElementById("whatsappIconLink") || document.querySelector(`[data-id="whatsappIconLink"]`);
          if (whatsappBtn) {
            whatsappBtn.setAttribute('href', value);
          }
        }

        setThemeData((prevData: any) => {
          const updated = { ...prevData };
          if (objectId === "Logo") updated["Logo"] = value;
          if (objectId === "SiteName") updated["SiteName"] = value;
          if (objectId === "Favicon") updated["Favicon"] = value;
          return updated;
        });

        setThemeColors((prevColors: any) => {
          const updated = { ...prevColors };
          if (objectId === "sitePrimaryColor") {
            console.log("Setting --color-primary to:", value);
            updated["sitePrimaryColor"] = value;
            document.documentElement.style.setProperty('--color-primary', value);
          }
          if (objectId === "siteSecconderyColor") {
            console.log("Setting --color-accent to:", value);
            updated["siteSecconderyColor"] = value;
            document.documentElement.style.setProperty('--color-accent', value);
          }
          if (objectId === "siteSuccessColor") {
            console.log("Setting --color-success to:", value);
            updated["siteSuccessColor"] = value;
            document.documentElement.style.setProperty('--color-success', value);
          }
          if (objectId === "siteDangerColor") {
            console.log("Setting --color-danger to:", value);
            updated["siteDangerColor"] = value;
            document.documentElement.style.setProperty('--color-danger', value);
          }
          if (objectId === "backgroundColorPrimary") {
            console.log("Setting --color-bg-primary to:", value);
            updated["backgroundColorPrimary"] = value;
            document.documentElement.style.setProperty('--color-bg-primary', value);
          }
          if (objectId === "backgroundColorSecondery") {
            console.log("Setting --color-bg-secondary to:", value);
            updated["backgroundColorSecondery"] = value;
            document.documentElement.style.setProperty('--color-bg-secondary', value);
          }
          return updated;
        });

        // Fallback: Dashboard tarafındaki objectId ile ID'si veya data-id'si eşleşen elementi bulup doğrudan DOM'da güncelle
        const element = document.getElementById(objectId) || document.querySelector(`[data-id="${objectId}"]`);

        if (element) {
          const tagName = element.tagName.toLowerCase();
          // 1. Eğer element bir HTML img etiketi ise
          if (tagName === 'img') {
            // Next.js (veya browser) responsive resim mekanizmasını (srcset) devre dışı bırak
            (element as HTMLImageElement).srcset = "";
            // Yeni resmi (Base64 veya URL) ata
            (element as HTMLImageElement).src = value;
          } 
          // 2. Eğer element bir link etiketi (örn. favicon) veya a (anchor) etiketi ise
          else if (tagName === 'link' || tagName === 'a') {
            element.setAttribute('href', value);
          }
          // 3. Eğer element standart bir yazı alanı ise
          else {
            (element as HTMLElement).innerText = value;
          }
        }
      }
    };

    window.addEventListener('message', handlePreviewMessage);
    return () => window.removeEventListener('message', handlePreviewMessage);
  }, []);

  return (
    <ThemeContext.Provider value={{ themeData, themeColors }}>
      {children}
      <div style={{ display: 'none' }} aria-hidden="true">
        <div id="sitePrimaryColor" data-id="sitePrimaryColor">{themeColors.sitePrimaryColor}</div>
        <div id="siteSecconderyColor" data-id="siteSecconderyColor">{themeColors.siteSecconderyColor}</div>
        <div id="siteSuccessColor" data-id="siteSuccessColor">{themeColors.siteSuccessColor}</div>
        <div id="siteDangerColor" data-id="siteDangerColor">{themeColors.siteDangerColor}</div>
        <div id="backgroundColorPrimary" data-id="backgroundColorPrimary">{themeColors.backgroundColorPrimary}</div>
        <div id="backgroundColorSecondery" data-id="backgroundColorSecondery">{themeColors.backgroundColorSecondery}</div>
      </div>
    </ThemeContext.Provider>
  );
}


