"use client";

import React, { useState, useEffect } from "react";
import * as LucideIcons from "lucide-react";

interface Props {
  initialData: any; // API'den gelen ham veri
}

const defaultWhyUsData = {
  WhyUsTagName: "Neden Biz?",
  WhyUsTagColor: "#b76e79",
  WhyUsTittle: "Butik Deneyimimiz",
  WhyUsList: [
    {
      WhyUsCartBgColor_0: "#fdf8f5",
      WhyUsCartIcon_0: "Sparkles",
      WhyUsCartTitle_0: "Özenle Seçilmiş Ürünler",
      WhyUsCartDescription_0: "Her parça titizlikle seçilir. Kaliteli kumaşlar ve şık tasarımlarla tarzınızı tamamlayın."
    },
    {
      WhyUsCartBgColor_1: "#fdf8f5",
      WhyUsCartIcon_1: "Gift",
      WhyUsCartTitle_1: "Hızlı & Güvenli Teslimat",
      WhyUsCartDescription_1: "Siparişleriniz özenle paketlenir ve en kısa sürede kapınıza ulaştırılır."
    },
    {
      WhyUsCartBgColor_2: "#fdf8f5",
      WhyUsCartIcon_2: "Heart",
      WhyUsCartTitle_2: "Kişisel Stil Danışmanlığı",
      WhyUsCartDescription_2: "Uzman ekibimiz size özel stil önerileri sunarak gardırobunuzu zenginleştirmenize yardımcı olur."
    }
  ]
};

// Map popular icons, fallback to Sparkles or a dynamic lookup if not found
const getIconComponent = (iconName: string) => {
  if (!iconName) return LucideIcons.Sparkles;
  
  // Try to find the icon in LucideIcons dynamically
  const IconComp = (LucideIcons as any)[iconName];
  if (IconComp) return IconComp;
  
  // Standardized fallback mapping
  const normalized = iconName.trim().toLowerCase();
  if (normalized.includes("truck") || normalized.includes("delivery") || normalized.includes("cargo")) {
    return LucideIcons.Truck;
  }
  if (normalized.includes("gift") || normalized.includes("package")) {
    return LucideIcons.Gift;
  }
  if (normalized.includes("heart") || normalized.includes("love")) {
    return LucideIcons.Heart;
  }
  if (normalized.includes("sparkle") || normalized.includes("star")) {
    return LucideIcons.Sparkles;
  }
  if (normalized.includes("shield") || normalized.includes("secure")) {
    return LucideIcons.Shield;
  }
  if (normalized.includes("headphone") || normalized.includes("support")) {
    return LucideIcons.Headphones;
  }
  if (normalized.includes("return") || normalized.includes("rotate")) {
    return LucideIcons.RotateCcw;
  }

  return LucideIcons.Sparkles;
};

export default function WhyUs({ initialData }: Props) {
  const [data, setData] = useState<any>(() => {
    // If incoming data is not empty, use it. Otherwise, fallback to default.
    if (initialData && Object.keys(initialData).length > 0) {
      return initialData;
    }
    return defaultWhyUsData;
  });

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === "THEME_UPDATE") {
        const { objectId, value } = event.data;

        // Support full category/component updates
        if ((event.data.key === "whyUs" || event.data.key === "WhyUs") && value) {
          setData(value);
          return;
        }

        // Support direct list updates
        if ((event.data.key === "whyUsList" || event.data.key === "WhyUsList") && Array.isArray(value)) {
          setData((prevData: any) => ({
            ...prevData,
            WhyUsList: value
          }));
          return;
        }

        setData((prevData: any) => {
          const updated = { ...prevData };
          let isListUpdated = false;

          // 1. LIST alanlarını kontrol et ve güncelle
          for (const key of Object.keys(updated)) {
            if (Array.isArray(updated[key])) {
              const match = objectId.match(/_(\d+)$/);
              if (match) {
                const targetIndex = parseInt(match[1]);
                let newList = [...updated[key]];

                // Dynamically expand the list if index is out of bounds.
                // Do not populate texts from default data when expanding in preview.
                while (newList.length <= targetIndex) {
                  const nextIndex = newList.length;
                  const fallbackItem = {
                    [`WhyUsCartBgColor_${nextIndex}`]: "#fdf8f5",
                    [`WhyUsCartIcon_${nextIndex}`]: "Sparkles",
                    [`WhyUsCartTitle_${nextIndex}`]: "",
                    [`WhyUsCartDescription_${nextIndex}`]: "",
                  };
                  newList.push({ ...fallbackItem });
                }

                newList = newList.map((item: any, idx: number) => {
                  const newItem = { ...item };
                  Object.keys(newItem).forEach((fieldKey) => {
                    if (fieldKey === objectId) {
                      newItem[fieldKey] = value;
                      isListUpdated = true;
                    }
                  });
                  if (idx === targetIndex && newItem[objectId] === undefined) {
                    newItem[objectId] = value;
                    isListUpdated = true;
                  }
                  return newItem;
                });
                updated[key] = newList;
              } else {
                updated[key] = updated[key].map((item: any) => {
                  const newItem = { ...item };
                  Object.keys(newItem).forEach((fieldKey) => {
                    if (fieldKey === objectId) {
                      newItem[fieldKey] = value;
                      isListUpdated = true;
                    }
                  });
                  return newItem;
                });
              }
            }
          }

          // 2. Tekil (normal) alanları güncelle
          if (!isListUpdated) {
            if (objectId === "WhyUsTagName") updated["WhyUsTagName"] = value;
            if (objectId === "WhyUsTagColor") updated["WhyUsTagColor"] = value;
            if (objectId === "WhyUsTittle") updated["WhyUsTittle"] = value;
          }

          return updated;
        });
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const tagName = data.WhyUsTagName || defaultWhyUsData.WhyUsTagName;
  const tagColor = data.WhyUsTagColor || defaultWhyUsData.WhyUsTagColor;
  const titleText = data.WhyUsTittle || defaultWhyUsData.WhyUsTittle;
  const list = data.WhyUsList !== undefined ? data.WhyUsList : defaultWhyUsData.WhyUsList;

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <p
            data-id="WhyUsTagName"
            id="WhyUsTagName"
            className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-3"
            style={{ color: tagColor }}
          >
            {tagName}
          </p>
          {/* Ensure elements for exact ID matching exist */}
          <span data-id="WhyUsTagColor" id="WhyUsTagColor" className="hidden">
            {tagColor}
          </span>
          <h2
            data-id="WhyUsTittle"
            id="WhyUsTittle"
            className="text-2xl md:text-3xl font-bold text-[#2d2d2d] tracking-tight"
          >
            {titleText}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {list.map((item: any, index: number) => {
            const bgColor = item[`WhyUsCartBgColor_${index}`] || "#fdf8f5";
            const iconName = item[`WhyUsCartIcon_${index}`] || "Sparkles";
            const itemTitle = item[`WhyUsCartTitle_${index}`] || "";
            const itemDesc = item[`WhyUsCartDescription_${index}`] || "";
            const IconComponent = getIconComponent(iconName);

            return (
              <div key={index} className="group text-center px-6">
                <span data-id={`WhyUsCartBgColor_${index}`} id={`WhyUsCartBgColor_${index}`} className="hidden">
                  {bgColor}
                </span>
                <span data-id={`WhyUsCartIcon_${index}`} id={`WhyUsCartIcon_${index}`} className="hidden">
                  {iconName}
                </span>

                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:opacity-90 transition-opacity duration-500"
                  style={{ backgroundColor: bgColor }}
                >
                  <IconComponent
                    className="w-6 h-6 transition-colors duration-500"
                    style={{ color: tagColor }}
                  />
                </div>
                <h3
                  data-id={`WhyUsCartTitle_${index}`}
                  id={`WhyUsCartTitle_${index}`}
                  className="text-base font-bold text-[#2d2d2d] mb-2"
                >
                  {itemTitle}
                </h3>
                <p
                  data-id={`WhyUsCartDescription_${index}`}
                  id={`WhyUsCartDescription_${index}`}
                  className="text-sm text-[#8a7e78] leading-relaxed max-w-[280px] mx-auto"
                >
                  {itemDesc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
