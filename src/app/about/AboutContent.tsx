"use client";

import React, { useState, useEffect } from "react";
import * as LucideIcons from "lucide-react";

interface Props {
  initialData: any; // API'den gelen ham veri
}

const defaultAboutData = {
  aboutUsTopSubTitle: "Biz Kimiz?",
  aboutUsTopMainTitle: "stlist Butik Hikayesi",
  aboutUsStoryCardTitle: "Tarzınızı Yansıtan Özgün Parçalar",
  aboutUsStoryCardContent: "stlist Butik, modern kadının dinamik, özgüvenli ve zarif duruşunu tamamlamak amacıyla kurulan, özgün tasarım ve seçkin kalite anlayışını benimsemiş bir moda platformudur.\n\nHer kadının stilinin, onun en kişisel ifadesi olduğuna inanıyoruz. Bu nedenle stlist olarak, geçici akımların ötesinde, zamansız zarafeti ve konforu bir arada sunan özel koleksiyonlar hazırlıyoruz. Gardırobunuza dahil edeceğiniz her bir parçanın, kendinizi özel ve rahat hissettirmesini önemsiyoruz.\n\nKoleksiyonlarımızda yer alan ürünleri belirlerken kaliteli kumaş dokularına, kusursuz kalıplara ve dikiş detaylarına özen gösteriyoruz. Gündüzden geceye, ofisten sokak stiline kadar hayatın her anında size eşlik edecek şık ve fonksiyonel seçenekleri bir araya getirmek temel prensibimizdir.",
  aboutUsExperienceCardTitle: "Seçkin Deneyim",
  aboutUsExperienceCardContent: "stlist ile yalnızca alışveriş yapmaz, özenle tasarlanmış bir butik deneyimini yaşarsınız. Hızlı kargo, şık paketleme ve kişisel stil rehberliğiyle her adımda yanınızdayız.",
  aboutUsExperienceCardBadge: "Müşteri Memnuniyeti Odaklı Hizmet",
  aboutUsFeaturesSubTitle: "Koleksiyon Felsefemiz",
  aboutUsFeaturesMainTitle: "Bizi Farklı Kılan Özellikler",
  aboutUsFeaturesList: [
    {
      featureItemIcon_0: "Gem",
      featureItemTitle_0: "Özenle Seçilmiş Koleksiyonlar",
      featureItemDescription_0: "Her parça, kalitesi ve duruşu titizlikle analiz edilerek sınırlı sayıda seçilir ve beğeninize sunulur."
    },
    {
      featureItemIcon_1: "ShieldCheck",
      featureItemTitle_1: "Premium Kumaş & İşçilik",
      featureItemDescription_1: "Gün boyu rahatlık ve şıklık vadeden, cildinize dost doğal lifler ve özenli terzilik dikişleri."
    },
    {
      featureItemIcon_2: "Compass",
      featureItemTitle_2: "Zamansız Tasarımlar",
      featureItemDescription_2: "Hızla tüketilen trendlerin ötesinde, her sezon gardırobunuzun kurtarıcı parçası olacak modern tasarımlar."
    },
    {
      featureItemIcon_3: "Heart",
      featureItemTitle_3: "Kişisel Stil Dokunuşu",
      featureItemDescription_3: "Sadece bir ürün satışı değil; doğru kombinler, beden uyumları ve kesintisiz müşteri desteği sunuyoruz."
    }
  ],
  aboutUsVisionCardBgColor: "",
  aboutUsVisionTitle: "Vizyonumuz",
  aboutUsVisionContent: "Moda geçici, stil ise kalıcıdır. Amacımız, trendlerin peşinden koşmak yerine, kendi özgün stilini keşfetmek ve tarzını zarafetle taşımak isteyen tüm kadınlara ilham kaynağı olmaktır."
};

const getIconComponent = (iconName: string) => {
  if (!iconName) return LucideIcons.Sparkles;

  const IconComp = (LucideIcons as any)[iconName];
  if (IconComp) return IconComp;

  const normalized = iconName.trim().toLowerCase();
  if (normalized.includes("gem") || normalized.includes("diamond")) {
    return LucideIcons.Gem;
  }
  if (normalized.includes("shield") || normalized.includes("check")) {
    return LucideIcons.ShieldCheck;
  }
  if (normalized.includes("compass") || normalized.includes("map")) {
    return LucideIcons.Compass;
  }
  if (normalized.includes("heart") || normalized.includes("love")) {
    return LucideIcons.Heart;
  }
  if (normalized.includes("sparkle") || normalized.includes("star")) {
    return LucideIcons.Sparkles;
  }
  if (normalized.includes("award") || normalized.includes("trophy")) {
    return LucideIcons.Award;
  }

  return LucideIcons.Sparkles;
};

export default function AboutContent({ initialData }: Props) {
  const [data, setData] = useState<any>(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      return {
        ...initialData,
        aboutUsFeaturesList: initialData.aboutUsFeaturesList || []
      };
    }
    return {
      ...defaultAboutData,
      aboutUsFeaturesList: []
    };
  });

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === "THEME_UPDATE") {
        const { objectId, value } = event.data;

        // Support full category/component updates
        if ((event.data.key === "about" || event.data.key === "About" || event.data.key === "aboutUs" || event.data.key === "AboutUs") && value) {
          setData(value);
          return;
        }

        // Support direct list updates
        if ((event.data.key === "aboutUsFeaturesList" || event.data.key === "AboutUsFeaturesList") && Array.isArray(value)) {
          setData((prevData: any) => ({
            ...prevData,
            aboutUsFeaturesList: value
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

                // Dynamically expand the list if index is out of bounds
                while (newList.length <= targetIndex) {
                  const nextIndex = newList.length;
                  const fallbackItem = {
                    [`featureItemIcon_${nextIndex}`]: "Sparkles",
                    [`featureItemTitle_${nextIndex}`]: "",
                    [`featureItemDescription_${nextIndex}`]: "",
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
            if (objectId === "aboutUsTopSubTitle") updated["aboutUsTopSubTitle"] = value;
            if (objectId === "aboutUsTopMainTitle") updated["aboutUsTopMainTitle"] = value;
            if (objectId === "aboutUsStoryCardTitle") updated["aboutUsStoryCardTitle"] = value;
            if (objectId === "aboutUsStoryCardContent") updated["aboutUsStoryCardContent"] = value;
            if (objectId === "aboutUsExperienceCardTitle") updated["aboutUsExperienceCardTitle"] = value;
            if (objectId === "aboutUsExperienceCardContent") updated["aboutUsExperienceCardContent"] = value;
            if (objectId === "aboutUsExperienceCardBadge") updated["aboutUsExperienceCardBadge"] = value;
            if (objectId === "aboutUsFeaturesSubTitle") updated["aboutUsFeaturesSubTitle"] = value;
            if (objectId === "aboutUsFeaturesMainTitle") updated["aboutUsFeaturesMainTitle"] = value;
            if (objectId === "aboutUsVisionCardBgColor") updated["aboutUsVisionCardBgColor"] = value;
            if (objectId === "aboutUsVisionTitle") updated["aboutUsVisionTitle"] = value;
            if (objectId === "aboutUsVisionContent") updated["aboutUsVisionContent"] = value;
          }

          return updated;
        });
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const topSubTitle = data.aboutUsTopSubTitle || defaultAboutData.aboutUsTopSubTitle;
  const topMainTitle = data.aboutUsTopMainTitle || defaultAboutData.aboutUsTopMainTitle;
  const storyCardTitle = data.aboutUsStoryCardTitle || defaultAboutData.aboutUsStoryCardTitle;
  const storyCardContent = data.aboutUsStoryCardContent || defaultAboutData.aboutUsStoryCardContent;
  const experienceCardTitle = data.aboutUsExperienceCardTitle || defaultAboutData.aboutUsExperienceCardTitle;
  const experienceCardContent = data.aboutUsExperienceCardContent || defaultAboutData.aboutUsExperienceCardContent;
  const experienceCardBadge = data.aboutUsExperienceCardBadge || defaultAboutData.aboutUsExperienceCardBadge;
  const featuresSubTitle = data.aboutUsFeaturesSubTitle || defaultAboutData.aboutUsFeaturesSubTitle;
  const featuresMainTitle = data.aboutUsFeaturesMainTitle || defaultAboutData.aboutUsFeaturesMainTitle;
  const featuresList = data.aboutUsFeaturesList && data.aboutUsFeaturesList.length > 0
    ? data.aboutUsFeaturesList
    : defaultAboutData.aboutUsFeaturesList;
  const visionCardBgColor = data.aboutUsVisionCardBgColor || defaultAboutData.aboutUsVisionCardBgColor;
  const visionTitle = data.aboutUsVisionTitle || defaultAboutData.aboutUsVisionTitle;
  const visionContent = data.aboutUsVisionContent || defaultAboutData.aboutUsVisionContent;

  return (
    <div className="min-h-screen bg-[#fdf8f5] py-16 md:py-24">
      {/* Hidden elements for exact data-id bindings of background properties */}
      <span data-id="aboutUsVisionCardBgColor" id="aboutUsVisionCardBgColor" className="hidden">{visionCardBgColor}</span>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-16 md:mb-20">
          <p 
            data-id="aboutUsTopSubTitle" 
            id="aboutUsTopSubTitle"
            className="text-[11px] font-semibold text-[#b76e79] tracking-[0.2em] uppercase mb-3"
          >
            {topSubTitle}
          </p>
          <h1 
            data-id="aboutUsTopMainTitle" 
            id="aboutUsTopMainTitle"
            className="text-3xl md:text-5xl font-bold text-[#2d2d2d] tracking-tight"
          >
            {topMainTitle}
          </h1>
          <div className="w-12 h-[1px] bg-[#b76e79] mx-auto mt-6" />
        </div>

        {/* Brand Story & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center mb-20 md:mb-28">
          {/* Text Content */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-[#f0e6df] transition-all hover:shadow-md duration-300">
            <h2 className="text-2xl font-bold text-[#2d2d2d] mb-6 flex items-center gap-2.5">
              <LucideIcons.Sparkles className="w-5 h-5 text-[#b76e79]" />
              <span 
                data-id="aboutUsStoryCardTitle" 
                id="aboutUsStoryCardTitle"
              >
                {storyCardTitle}
              </span>
            </h2>
            <div 
              data-id="aboutUsStoryCardContent" 
              id="aboutUsStoryCardContent"
              className="space-y-6 text-sm text-[#8a7e78] leading-relaxed whitespace-pre-line"
            >
              {storyCardContent}
            </div>
          </div>

          {/* Visual Highlight Card */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-[#b76e79]/5 rounded-3xl blur-2xl -m-4" />
            <div className="relative bg-gradient-to-br from-[#2d2d2d] via-[#3a3035] to-[#2d2d2d] rounded-3xl p-8 md:p-10 text-white shadow-xl">
              <div className="absolute top-0 right-0 p-8 opacity-[0.03]" style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                backgroundSize: '20px 20px'
              }} />
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                <Crown className="w-6 h-6 text-[#d4a373]" />
              </div>
              <h3 
                data-id="aboutUsExperienceCardTitle" 
                id="aboutUsExperienceCardTitle"
                className="text-xl font-bold text-white mb-4"
              >
                {experienceCardTitle}
              </h3>
              <p 
                data-id="aboutUsExperienceCardContent" 
                id="aboutUsExperienceCardContent"
                className="text-sm text-white/70 leading-relaxed mb-6 font-light"
              >
                {experienceCardContent}
              </p>
              <div className="flex items-center gap-3 pt-6 border-t border-white/10">
                <div className="w-8 h-8 rounded-full bg-[#b76e79]/20 flex items-center justify-center text-[#d4a373] text-xs font-semibold">
                  100%
                </div>
                <span 
                  data-id="aboutUsExperienceCardBadge" 
                  id="aboutUsExperienceCardBadge"
                  className="text-xs text-white/80 font-medium tracking-wide"
                >
                  {experienceCardBadge}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Core Pillars / Values Grid */}
        <div className="mb-20 md:mb-28">
          <div className="text-center mb-12">
            <p 
              data-id="aboutUsFeaturesSubTitle" 
              id="aboutUsFeaturesSubTitle"
              className="text-[11px] font-semibold text-[#b76e79] tracking-[0.2em] uppercase mb-3"
            >
              {featuresSubTitle}
            </p>
            <h2 
              data-id="aboutUsFeaturesMainTitle" 
              id="aboutUsFeaturesMainTitle"
              className="text-2xl md:text-3xl font-bold text-[#2d2d2d] tracking-tight"
            >
              {featuresMainTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuresList.map((item: any, index: number) => {
              const iconName = item[`featureItemIcon_${index}`] || "Sparkles";
              const title = item[`featureItemTitle_${index}`] || "";
              const desc = item[`featureItemDescription_${index}`] || "";
              const IconComponent = getIconComponent(iconName);

              return (
                <div 
                  key={index} 
                  className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-[#f0e6df] hover:border-[#b76e79]/30 transition-all duration-300 group hover:-translate-y-1"
                >
                  <span data-id={`featureItemIcon_${index}`} className="hidden">{iconName}</span>
                  <div className="w-12 h-12 rounded-2xl bg-[#fdf8f5] flex items-center justify-center mb-5 group-hover:bg-[#b76e79]/10 transition-colors duration-300">
                    <IconComponent className="w-5 h-5 text-[#b76e79]/70 group-hover:text-[#b76e79] transition-colors duration-300" />
                  </div>
                  <h3 
                    data-id={`featureItemTitle_${index}`}
                    className="font-bold text-[#2d2d2d] text-base mb-3 leading-snug"
                  >
                    {title}
                  </h3>
                  <p 
                    data-id={`featureItemDescription_${index}`}
                    className="text-xs text-[#8a7e78] leading-relaxed"
                  >
                    {desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Vision Quote Box */}
        <div className="bg-gradient-to-tr from-white via-[#faf5f2] to-white border border-[#f0e4de] rounded-[2.5rem] p-8 md:p-16 text-center max-w-4xl mx-auto shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(183,110,121,0.06),transparent_60%)] pointer-events-none" />
          <div className="relative z-10">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-[#f0e6df]">
              <LucideIcons.Award className="w-5 h-5 text-[#b76e79]" />
            </div>
            <h2 
              data-id="aboutUsVisionTitle" 
              id="aboutUsVisionTitle"
              className="text-xl md:text-2xl font-bold text-[#2d2d2d] mb-4"
            >
              {visionTitle}
            </h2>
            <p 
              data-id="aboutUsVisionContent" 
              id="aboutUsVisionContent"
              className="text-base md:text-lg text-[#5c4a47] max-w-2xl mx-auto mb-6 leading-relaxed font-light italic"
            >
              &ldquo;{visionContent}&rdquo;
            </p>
            <div className="w-12 h-[1px] bg-[#b76e79]/40 mx-auto" />
          </div>
        </div>

      </div>
    </div>
  );
}

// Simple inline SVG helper for Crown icon
const Crown = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z" />
    <path d="M5 20h14" />
  </svg>
);
