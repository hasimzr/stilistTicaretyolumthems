"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

interface Props {
  initialData: any; // API'den gelen ham veri
}

const defaultData = {
  toSetInMotionIsShow: "true",
  toSetInMotionBannerSubTitle: "Özel Fırsatlar",
  toSetInMotionBannerMainTitle: "Tarzınızı Keşfedin,\nKendinizi Şımartın",
  toSetInMotionBannerDescription: "Hemen üye olun, yeni koleksiyonlardan ve özel indirimlerden ilk siz haberdar olun.",
  toSetInMotionPrimaryButtonShow: "true",
  toSetInMotionPrimaryButtonText: "Hemen Üye Ol",
  toSetInMotionPrimaryButtonLink: "/register",
  toSetInMotionSecondaryButtonShow: "true",
  toSetInMotionSecondaryButtonText: "Koleksiyonları İncele",
  toSetInMotionSecondaryButtonLink: "/products"
};

export default function ToSetInMotion({ initialData }: Props) {
  const [data, setData] = useState<any>(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      return initialData;
    }
    return defaultData;
  });

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'THEME_UPDATE') {
        const { objectId, value } = event.data;

        // Support full category/component updates
        if ((event.data.key === "toSetInMotion" || event.data.key === "ToSetInMotion") && value) {
          setData(value);
          return;
        }
        
        setData((prevData: any) => {
          const updated = { ...prevData };
          let isListUpdated = false;
          
          // 1. LIST alanlarını kontrol et ve güncelle
          for (const key of Object.keys(updated)) {
            if (Array.isArray(updated[key])) {
              updated[key] = updated[key].map((item: any) => {
                const newItem = { ...item };
                Object.keys(newItem).forEach(fieldKey => {
                  if (fieldKey === objectId) {
                    newItem[fieldKey] = value;
                    isListUpdated = true;
                  }
                });
                return newItem;
              });
            }
          }
          
          // 2. Tekil (normal) alanları güncelle
          if (!isListUpdated) {
            if (objectId === "toSetInMotionIsShow") updated["toSetInMotionIsShow"] = value;
            if (objectId === "toSetInMotionBannerSubTitle") updated["toSetInMotionBannerSubTitle"] = value;
            if (objectId === "toSetInMotionBannerMainTitle") updated["toSetInMotionBannerMainTitle"] = value;
            if (objectId === "toSetInMotionBannerDescription") updated["toSetInMotionBannerDescription"] = value;
            if (objectId === "toSetInMotionPrimaryButtonShow") updated["toSetInMotionPrimaryButtonShow"] = value;
            if (objectId === "toSetInMotionPrimaryButtonText") updated["toSetInMotionPrimaryButtonText"] = value;
            if (objectId === "toSetInMotionPrimaryButtonLink") updated["toSetInMotionPrimaryButtonLink"] = value;
            if (objectId === "toSetInMotionSecondaryButtonShow") updated["toSetInMotionSecondaryButtonShow"] = value;
            if (objectId === "toSetInMotionSecondaryButtonText") updated["toSetInMotionSecondaryButtonText"] = value;
            if (objectId === "toSetInMotionSecondaryButtonLink") updated["toSetInMotionSecondaryButtonLink"] = value;
          }
          
          return updated;
        });
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const isShow = data.toSetInMotionIsShow !== undefined 
    ? String(data.toSetInMotionIsShow) === "true" 
    : String(defaultData.toSetInMotionIsShow) === "true";
  
  if (!isShow) {
    return (
      <span data-id="toSetInMotionIsShow" id="toSetInMotionIsShow" className="hidden" />
    );
  }

  const subTitle = data.toSetInMotionBannerSubTitle || defaultData.toSetInMotionBannerSubTitle;
  const mainTitle = data.toSetInMotionBannerMainTitle || defaultData.toSetInMotionBannerMainTitle;
  const description = data.toSetInMotionBannerDescription || defaultData.toSetInMotionBannerDescription;
  
  const primaryShow = data.toSetInMotionPrimaryButtonShow !== undefined 
    ? String(data.toSetInMotionPrimaryButtonShow) === "true" 
    : String(defaultData.toSetInMotionPrimaryButtonShow) === "true";
  const primaryText = data.toSetInMotionPrimaryButtonText || defaultData.toSetInMotionPrimaryButtonText;
  const primaryLink = data.toSetInMotionPrimaryButtonLink || defaultData.toSetInMotionPrimaryButtonLink;
  
  const secondaryShow = data.toSetInMotionSecondaryButtonShow !== undefined 
    ? String(data.toSetInMotionSecondaryButtonShow) === "true" 
    : String(defaultData.toSetInMotionSecondaryButtonShow) === "true";
  const secondaryText = data.toSetInMotionSecondaryButtonText || defaultData.toSetInMotionSecondaryButtonText;
  const secondaryLink = data.toSetInMotionSecondaryButtonLink || defaultData.toSetInMotionSecondaryButtonLink;

  return (
    <section className="py-20 md:py-28 relative overflow-hidden" data-id="toSetInMotionIsShow" id="toSetInMotionIsShow">
      {/* Background color or default gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2d2d2d] via-[#3a3035] to-[#2d2d2d]" />
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />
      {/* Decorative gradient accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#b76e79]/10 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p 
          className="text-[11px] font-semibold text-[#d4a373] tracking-[0.2em] uppercase mb-4"
          data-id="toSetInMotionBannerSubTitle"
          id="toSetInMotionBannerSubTitle"
        >
          {subTitle}
        </p>
        <h2 
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 tracking-tight leading-tight whitespace-pre-line"
          data-id="toSetInMotionBannerMainTitle"
          id="toSetInMotionBannerMainTitle"
        >
          {mainTitle}
        </h2>
        <p 
          className="text-base md:text-lg text-white/50 mb-10 max-w-xl mx-auto font-light leading-relaxed"
          data-id="toSetInMotionBannerDescription"
          id="toSetInMotionBannerDescription"
        >
          {description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {primaryShow && (
            <Link
              href={primaryLink}
              data-id="toSetInMotionPrimaryButtonText"
              id="toSetInMotionPrimaryButtonText"
              className="inline-flex items-center justify-center gap-2.5 bg-[#b76e79] text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-[#a35d68] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              <Sparkles className="w-4 h-4" />
              {primaryText}
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
          
          <span data-id="toSetInMotionPrimaryButtonShow" id="toSetInMotionPrimaryButtonShow" className="hidden">{String(primaryShow)}</span>
          <span data-id="toSetInMotionPrimaryButtonLink" id="toSetInMotionPrimaryButtonLink" className="hidden">{primaryLink}</span>
          
          {secondaryShow && (
            <Link
              href={secondaryLink}
              data-id="toSetInMotionSecondaryButtonText"
              id="toSetInMotionSecondaryButtonText"
              className="inline-flex items-center justify-center gap-2 bg-white/5 backdrop-blur-sm text-white px-8 py-3.5 rounded-full font-medium text-sm border border-white/10 hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5"
            >
              {secondaryText}
            </Link>
          )}
          <span data-id="toSetInMotionSecondaryButtonShow" id="toSetInMotionSecondaryButtonShow" className="hidden">{String(secondaryShow)}</span>
          <span data-id="toSetInMotionSecondaryButtonLink" id="toSetInMotionSecondaryButtonLink" className="hidden">{secondaryLink}</span>
        </div>
      </div>
    </section>
  );
}
