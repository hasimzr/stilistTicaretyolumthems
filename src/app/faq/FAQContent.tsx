"use client";

import React, { useState, useEffect } from "react";
import { ChevronDown, ChevronUp, MessageCircle, HelpCircle } from "lucide-react";
import Link from "next/link";

interface Props {
  initialData: any; // API'den gelen ham veri
}

const defaultFaqItems = [
  {
    itemCategoryName_0: "Sipariş ve Kargo",
    itemQuestion_0: "Siparişim ne zaman kargoya verilir?",
    itemAnswer_0: "Hafta içi saat 15:00'e kadar verilen siparişleriniz aynı gün, bu saatten sonra veya hafta sonu verilen siparişleriniz ise takip eden ilk iş gününde özenle paketlenerek kargoya teslim edilmektedir."
  },
  {
    itemCategoryName_1: "Sipariş ve Kargo",
    itemQuestion_1: "Kargo ücreti ne kadar?",
    itemAnswer_1: "stlist Butik'te yapacağınız 1000 TL ve üzeri tüm alışverişlerinizde kargo ücretsizdir. 1000 TL altındaki siparişleriniz için standart kargo ücreti 49.90 TL'dir."
  },
  {
    itemCategoryName_2: "Sipariş ve Kargo",
    itemQuestion_2: "Siparişimi nasıl takip edebilirim?",
    itemAnswer_2: "Siparişiniz kargoya teslim edildiğinde SMS ve e-posta yoluyla kargo takip linkiniz iletilir. Ayrıca üye girişi yaparak 'Hesabım > Siparişlerim' ekranından güncel kargo durumunuzu anlık olarak takip edebilirsiniz."
  },
  {
    itemCategoryName_3: "Ödeme",
    itemQuestion_3: "Hangi ödeme yöntemlerini kabul ediyorsunuz?",
    itemAnswer_3: "Kredi kartı, banka kartı ve Havale/EFT ile ödeme gerçekleştirebilirsiniz. Anlaşmalı bankaların kredi kartlarına vade farksız taksit seçeneklerimiz mevcuttur."
  },
  {
    itemCategoryName_4: "Ödeme",
    itemQuestion_4: "Kart bilgilerim güvende mi?",
    itemAnswer_4: "Alışveriş güvenliğiniz bizim için birinci önceliktir. Sitemizde yapılan tüm işlemler 256-Bit SSL şifreleme protokolü ve 3D Secure güvenli ödeme altyapısı ile korunmaktadır. Kredi kartı bilgileriniz kesinlikle sunucularımızda saklanmaz."
  },
  {
    itemCategoryName_5: "İade ve Değişim",
    itemQuestion_5: "Satın aldığım ürünü iade edebilir miyim?",
    itemAnswer_5: "Evet, siparişinizi teslim aldığınız tarihten itibaren 14 gün içerisinde; kullanılmamış, etiketleri sökülmemiş ve tekrar satılabilirlik özelliğini kaybetmemiş ürünlerinizi ücretsiz iade koduyla kolayca iade edebilirsiniz."
  },
  {
    itemCategoryName_6: "İade ve Değişim",
    itemQuestion_6: "Ürün değişimi yapıyor musunuz?",
    itemAnswer_6: "Evet, satın aldığınız ürünün beden veya renk değişimi mevcuttur. Değişim talebinizi başlatmak için siparişinizle birlikte gelen değişim formunu doldurarak kargo kodu ile bize gönderebilir ya da müşteri hizmetlerimizle iletişime geçebilirsiniz."
  },
  {
    itemCategoryName_7: "İade ve Değişim",
    itemQuestion_7: "İade edilen ürünün ücret iadesi ne zaman yapılır?",
    itemAnswer_7: "İade ettiğiniz ürün depomuza ulaştıktan sonra kalite kontrol ekibimiz tarafından incelenir. İade şartlarına uygunluğu onaylanan ürünlerin ücret iadesi 3 ila 5 iş günü içerisinde kartınıza veya banka hesabınıza aktarılır."
  },
  {
    itemCategoryName_8: "Hesap ve Üyelik",
    itemQuestion_8: "Alışveriş yapmak için üye olmak zorunda mıyım?",
    itemAnswer_8: "Güvenli sipariş takibi, faturalama işlemleri ve sonraki alışverişlerinizde daha hızlı işlem yapabilmeniz adına sitemizden alışveriş yapabilmek için üye olmanız gerekmektedir. Üyelik işlemi tamamen ücretsizdir ve yalnızca birkaç saniye sürer."
  },
  {
    itemCategoryName_9: "Hesap ve Üyelik",
    itemQuestion_9: "Üyelere özel ayrıcalıklar nelerdir?",
    itemAnswer_9: "stlist üyeleri, yeni koleksiyon lansmanlarından ve sezon indirimlerinden öncelikli olarak haberdar olurlar. Ayrıca doğum günlerine özel sürpriz indirim kuponları ve sadece üyelere özel yürütülen hediye kampanyalarından yararlanma fırsatına sahip olurlar."
  },
  {
    itemCategoryName_10: "Genel",
    itemQuestion_10: "Kıyafetlerin beden kalıpları nasıl? Hangi bedeni seçmeliyim?",
    itemAnswer_10: "Koleksiyonumuzdaki ürünlerin çoğu standart/rahat kalıptır. Ürün detay sayfalarında yer alan 'Beden Tablosu' yardımıyla kendi ölçülerinize en uygun bedeni seçebilir veya aklınıza takılan sorular için canlı stil danışmanımıza WhatsApp üzerinden ulaşabilirsiniz."
  }
];

export default function FAQContent({ initialData }: Props) {
  const [data, setData] = useState<any>(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      return {
        ...initialData,
        faqItems: initialData.faqItems || []
      };
    }
    return {
      faqSubTitle: "Yardım & Destek",
      faqMainTitle: "Sıkça Sorulan Sorular",
      faqItems: [],
      faqFooterTitle: "Farklı bir sorunuz mu var?",
      faqFooterDescription: "Aradığınız cevabı bulamadıysanız, destek ekibimiz size memnuniyetle yardımcı olmaya hazırdır.",
      faqFooterButtonIsShow: "true",
      faqFooterButtonText: "Bize Ulaşın",
      faqFooterButtonLink: "/contact",
      faqPageBgColor: "#fdf8f5"
    };
  });

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("Tümü");

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === "THEME_UPDATE") {
        const { objectId, value } = event.data;

        // Support full category/component updates
        if ((event.data.key === "faq" || event.data.key === "FAQ") && value) {
          setData(value);
          return;
        }

        // Support direct list updates
        if ((event.data.key === "faqItems" || event.data.key === "FaqItems") && Array.isArray(value)) {
          setData((prevData: any) => ({
            ...prevData,
            faqItems: value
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

                // Dynamically expand the list using empty default values if index is out of bounds
                while (newList.length <= targetIndex) {
                  const nextIndex = newList.length;
                  const fallbackItem = {
                    [`itemCategoryName_${nextIndex}`]: "",
                    [`itemQuestion_${nextIndex}`]: "",
                    [`itemAnswer_${nextIndex}`]: "",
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
                // If it is an array but no index matches (fallback update)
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
            if (objectId === "faqSubTitle") updated["faqSubTitle"] = value;
            if (objectId === "faqMainTitle") updated["faqMainTitle"] = value;
            if (objectId === "faqFooterTitle") updated["faqFooterTitle"] = value;
            if (objectId === "faqFooterDescription") updated["faqFooterDescription"] = value;
            if (objectId === "faqFooterButtonIsShow") updated["faqFooterButtonIsShow"] = value;
            if (objectId === "faqFooterButtonText") updated["faqFooterButtonText"] = value;
            if (objectId === "faqFooterButtonLink") updated["faqFooterButtonLink"] = value;
            if (objectId === "faqPageBgColor") updated["faqPageBgColor"] = value;
          }

          return updated;
        });
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Get current faq items list (use default if empty/not provided)
  const faqItemsList = data.faqItems && data.faqItems.length > 0
    ? data.faqItems
    : defaultFaqItems;

  // Process items to have unified property names and originalIndex
  const processedFaqItems = faqItemsList.map((item: any, originalIndex: number) => {
    return {
      originalIndex,
      category: item[`itemCategoryName_${originalIndex}`] || "Genel",
      question: item[`itemQuestion_${originalIndex}`] || "",
      answer: item[`itemAnswer_${originalIndex}`] || "",
    };
  });

  // Extract categories dynamically
  const categories: string[] = [
    "Tümü",
    ...(Array.from(new Set(processedFaqItems.map((item: any) => item.category as string).filter(Boolean))) as string[]),
  ];

  // Filter based on selected category
  const filteredFAQ = selectedCategory === "Tümü"
    ? processedFaqItems
    : processedFaqItems.filter((item: any) => item.category === selectedCategory);

  const subTitle = data.faqSubTitle || "Yardım & Destek";
  const mainTitle = data.faqMainTitle || "Sıkça Sorulan Sorular";
  const footerTitle = data.faqFooterTitle || "Farklı bir sorunuz mu var?";
  const footerDescription = data.faqFooterDescription || "Aradığınız cevabı bulamadıysanız, destek ekibimiz size memnuniyetle yardımcı olmaya hazırdır.";
  const footerButtonIsShow = data.faqFooterButtonIsShow === "true" || data.faqFooterButtonIsShow === true;
  const footerButtonText = data.faqFooterButtonText || "Bize Ulaşın";
  const footerButtonLink = data.faqFooterButtonLink || "/contact";
  return (
    <div className="min-h-screen bg-[#fdf8f5] py-16 md:py-24">
      {/* Hidden meta fields to enable live preview updates for page configurations */}
      <span data-id="faqFooterButtonIsShow" id="faqFooterButtonIsShow" className="hidden">{String(data.faqFooterButtonIsShow)}</span>
      <span data-id="faqFooterButtonLink" id="faqFooterButtonLink" className="hidden">{footerButtonLink}</span>

      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <p 
          data-id="faqSubTitle" 
          id="faqSubTitle"
          className="text-[11px] font-semibold text-[#b76e79] tracking-[0.2em] uppercase mb-3"
        >
          {subTitle}
        </p>
        <h1 
          data-id="faqMainTitle" 
          id="faqMainTitle"
          className="text-3xl md:text-5xl font-bold text-[#2d2d2d] tracking-tight"
        >
          {mainTitle}
        </h1>
        <div className="w-12 h-[1px] bg-[#b76e79] mx-auto mt-6" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2.5 mb-10 justify-center">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setOpenIndex(null); // Close active accordion when changing category
                }}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                  isActive
                    ? "bg-[#b76e79] text-white shadow-md hover:bg-[#a35d68]"
                    : "bg-white text-[#8a7e78] border border-[#f0e6df] hover:bg-[#fdf8f5] hover:text-[#2d2d2d]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Accordion List */}
        <div className="space-y-4 mb-16">
          {filteredFAQ.map((item: any) => {
            const isOpen = openIndex === item.originalIndex;
            return (
              <div
                key={item.originalIndex}
                className="bg-white rounded-2xl border border-[#f0e6df] overflow-hidden shadow-[0_4px_16px_rgba(183,110,121,0.02)] hover:shadow-[0_4px_16px_rgba(183,110,121,0.05)] transition-all duration-300"
              >
                <button
                  onClick={() => toggleQuestion(item.originalIndex)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-[rgba(253,248,245,0.3)] transition-all duration-200"
                >
                  <div className="pr-4">
                    <span
                      data-id={`itemCategoryName_${item.originalIndex}`}
                      className="text-[10px] font-semibold uppercase tracking-wider text-[#b76e79] bg-[rgba(183,110,121,0.05)] px-2.5 py-1 rounded-full"
                    >
                      {item.category}
                    </span>
                    <h3
                      data-id={`itemQuestion_${item.originalIndex}`}
                      className="text-sm md:text-base font-bold text-[#2d2d2d] mt-3.5 leading-snug"
                    >
                      {item.question}
                    </h3>
                  </div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors shrink-0 ${isOpen ? "bg-[rgba(183,110,121,0.1)] text-[#b76e79]" : "bg-[#fdf8f5] text-[#8a7e78]"}`}>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {/* Accordion Content */}
                <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[300px] border-t border-[#f7f0eb]" : "max-h-0"}`}>
                  <div
                    data-id={`itemAnswer_${item.originalIndex}`}
                    className="px-6 py-5 text-sm text-[#8a7e78] leading-relaxed bg-[rgba(253,248,245,0.1)]"
                  >
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Support Call-to-Action Card */}
        <div className="bg-[#faf5f0] border border-[#f0e6df] rounded-3xl p-8 text-center max-w-2xl mx-auto shadow-sm relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-[rgba(183,110,121,0.05)] rounded-full blur-[60px] pointer-events-none" />
          <div className="relative z-10">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto mb-5 border border-[#f0e6df]">
              <HelpCircle className="w-5 h-5 text-[#b76e79]" />
            </div>
            <h2 
              data-id="faqFooterTitle" 
              id="faqFooterTitle"
              className="text-lg font-bold text-[#2d2d2d] mb-2"
            >
              {footerTitle}
            </h2>
            <p 
              data-id="faqFooterDescription" 
              id="faqFooterDescription"
              className="text-xs text-[#8a7e78] mb-6 max-w-sm mx-auto leading-relaxed"
            >
              {footerDescription}
            </p>
            {footerButtonIsShow && (
              <Link
                href={footerButtonLink}
                data-id="faqFooterButtonText"
                id="faqFooterButtonText"
                className="inline-flex items-center justify-center gap-2 bg-[#b76e79] text-white px-7 py-3 rounded-full font-semibold text-xs hover:bg-[#a35d68] transition-all duration-300 shadow-md hover:shadow-lg active:scale-95"
              >
                <MessageCircle className="w-4 h-4" />
                {footerButtonText}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
