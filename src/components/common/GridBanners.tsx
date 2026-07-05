"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Gift, Heart, Crown } from "lucide-react";

interface Props {
  initialData?: {
    gridList?: Array<{
      [key: string]: string;
    }>;
  } | null;
}

const defaultGridList: Record<string, string>[] = [
  {
    cardImage_0: "/banners/summer-sale.png",
    cardTitle_0: "Yaz Koleksiyonu",
    cardSubtitle_0: "Tarzınızı yansıtan parçalar",
    badgeText_0: "%30 İNDİRİM",
    buttonText_0: "Koleksiyonu Keşfet",
    cardLink_0: "/products",
  },
  {
    cardImage_1: "/banners/new-products.png",
    cardTitle_1: "Yeni Gelenler",
    cardSubtitle_1: "",
    badgeText_1: "YENİ",
    buttonText_1: "Hemen İncele",
    cardLink_1: "/products",
  },
  {
    cardImage_2: "/banners/free-shipping.png",
    cardTitle_2: "Ücretsiz Kargo",
    cardSubtitle_2: "",
    badgeText_2: "KARGO BEDAVA",
    buttonText_2: "Alışverişe Başla",
    cardLink_2: "/products",
  },
  {
    cardImage_3: "/banners/sensor-collection.png",
    cardTitle_3: "Aksesuar",
    cardSubtitle_3: "",
    badgeText_3: "",
    buttonText_3: "Keşfet",
    cardLink_3: "/products",
  },
  {
    cardImage_4: "/banners/membership.png",
    cardTitle_4: "VIP Üyelik",
    cardSubtitle_4: "",
    badgeText_4: "VIP",
    buttonText_4: "Üye Ol",
    cardLink_4: "/register",
  },
];

const getGridContainerClasses = (total: number) => {
  if (total === 1) {
    return "grid grid-cols-1 gap-3 md:gap-4 auto-rows-[250px] md:auto-rows-[400px]";
  }
  if (total === 2) {
    return "grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 auto-rows-[220px] md:auto-rows-[350px]";
  }
  if (total === 3 || total === 4) {
    return "grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[220px]";
  }
  return "grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[220px]";
};

const getItemClasses = (index: number, total: number) => {
  if (total === 1) {
    return "col-span-1";
  }
  if (total === 2) {
    return "col-span-1";
  }
  if (total === 4 && index === 3) {
    return "col-span-1 md:col-span-3 md:row-span-1";
  }
  if (total === 6 && index === 5) {
    return "col-span-1 md:col-span-4 md:row-span-1";
  }
  if (index === 0) {
    return "col-span-1 md:col-span-2 md:row-span-2";
  }
  return "col-span-1 md:col-span-1 md:row-span-1";
};

const getIcon = (index: number) => {
  const iconIndex = index % 5;
  if (iconIndex === 0) return <Sparkles className="w-3 h-3 inline-block -mt-0.5" />;
  if (iconIndex === 2) return <Gift className="w-3 h-3 inline-block -mt-0.5" />;
  if (iconIndex === 4) return <Crown className="w-3 h-3 inline-block -mt-0.5" />;
  return null;
};

const GridBanners: React.FC<Props> = ({ initialData }) => {
  const [data, setData] = useState<any>(() => {
    const list = initialData?.gridList && initialData.gridList.length > 0
      ? initialData.gridList
      : defaultGridList;
    return { gridList: list };
  });

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (!event.data) return;

      // 1. List-level update (e.g. adding/removing items or sending the entire list)
      if (event.data.type === "THEME_UPDATE" && event.data.key === "gridBanner") {
        const updatedList = event.data.value?.gridList;
        if (updatedList && Array.isArray(updatedList) && updatedList.length > 0) {
          setData({ gridList: updatedList });
          return;
        }
      }

      // 2. Individual field update within the list
      if (event.data.type === "THEME_UPDATE" && event.data.objectId) {
        const { objectId, value } = event.data;
        setData((prevData: any) => {
          const updated = { ...prevData };
          if (Array.isArray(updated.gridList)) {
            const match = objectId.match(/_(\d+)$/);
            if (match) {
              const targetIndex = parseInt(match[1]);
              let newList = [...updated.gridList];

              // Dynamically expand the list using default items if index is out of bounds
              while (newList.length <= targetIndex) {
                const nextIndex = newList.length;
                const fallbackItem = defaultGridList[nextIndex] || {};
                newList.push({ ...fallbackItem });
              }

              newList = newList.map((item, idx) => {
                const newItem = { ...item };
                Object.keys(newItem).forEach((fieldKey) => {
                  if (fieldKey === objectId) {
                    newItem[fieldKey] = value;
                  }
                });
                if (idx === targetIndex && newItem[objectId] === undefined) {
                  newItem[objectId] = value;
                }
                return newItem;
              });

              updated.gridList = newList;
            } else {
              // Standard field-level update without index (fallback)
              updated.gridList = updated.gridList.map((item: any) => {
                const newItem = { ...item };
                Object.keys(newItem).forEach((fieldKey) => {
                  if (fieldKey === objectId) {
                    newItem[fieldKey] = value;
                  }
                });
                return newItem;
              });
            }
          }
          return updated;
        });
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const getBannerData = (item: any, index: number) => {
    return {
      image: item[`cardImage_${index}`] || "/assets/placeholder.png",
      badge: item[`badgeText_${index}`] || "",
      title: item[`cardTitle_${index}`] || "",
      subtitle: item[`cardSubtitle_${index}`] || "",
      ctaText: item[`buttonText_${index}`] || "",
      link: item[`cardLink_${index}`] || "/products",
    };
  };

  const gridList = data?.gridList || defaultGridList;
  const gridContainerClass = getGridContainerClasses(gridList.length);

  return (
    <section className="w-full bg-[#fdf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 md:py-8">
        {/* Bento Grid Layout */}
        <div className={gridContainerClass}>
          {gridList.map((item: any, index: number) => {
            const banner = getBannerData(item, index);
            const itemClass = getItemClasses(index, gridList.length);
            const icon = getIcon(index);
            const isLarge = itemClass.includes("row-span-2");

            return (
              <Link
                key={index}
                data-id={`cardLink_${index}`}
                id={`cardLink_${index}`}
                href={banner.link}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 ${itemClass}`}
              >
                <img
                  data-id={`cardImage_${index}`}
                  id={`cardImage_${index}`}
                  src={banner.image}
                  alt={banner.title || "Banner"}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  draggable={false}
                />

                {/* Elegant gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />

                {/* Badge */}
                <span
                  className={`absolute top-5 left-5 bg-[#b76e79] text-white text-[10px] md:text-xs font-bold px-3.5 py-1.5 rounded-full tracking-wider shadow-lg z-10 backdrop-blur-sm ${banner.badge ? "inline-flex items-center gap-1" : "hidden"
                    }`}
                >
                  {icon}
                  <span
                    data-id={`badgeText_${index}`}
                    id={`badgeText_${index}`}
                  >
                    {banner.badge}
                  </span>
                </span>

                {/* Text Content */}
                <div className="absolute bottom-5 left-5 md:bottom-7 md:left-7 z-10 pr-5">
                  <p
                    data-id={`cardSubtitle_${index}`}
                    id={`cardSubtitle_${index}`}
                    className={`text-white/70 text-xs md:text-sm font-light tracking-wide mb-1 ${banner.subtitle ? "block" : "hidden"
                      }`}
                  >
                    {banner.subtitle}
                  </p>

                  <h3
                    data-id={`cardTitle_${index}`}
                    id={`cardTitle_${index}`}
                    className={`text-white font-bold tracking-tight mb-3 leading-tight ${isLarge ? "text-xl md:text-3xl" : "text-sm md:text-lg"
                      } ${banner.title ? "block" : "hidden"}`}
                  >
                    {banner.title}
                  </h3>

                  <div className={`inline-flex items-center gap-2 bg-white/15 backdrop-blur-md text-white rounded-full font-semibold border border-white/25 group-hover:bg-[#b76e79] group-hover:text-white group-hover:border-[#b76e79] transition-all duration-400 shadow-lg ${isLarge ? "px-5 py-2.5 text-sm" : "px-3.5 py-1.5 text-xs"
                    }`}>
                    <span data-id={`buttonText_${index}`} id={`buttonText_${index}`}>
                      {banner.ctaText}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>

                {/* Hover border glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl ring-2 ring-[#b76e79]/40 ring-inset" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default GridBanners;
