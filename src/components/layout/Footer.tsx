"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";
import logo from "@/assets/logo.png";
import { useTheme } from "@/context/ThemePreviewProvider";
import ModalComponent from "../ModalCompanent";
import {
  PRELIMINARY_INFORMATION_FORM,
  DISTANCE_SALES_AGREEMENT,
  KVKK_TEXT,
  CANCELLATION_AND_RETURN_CONDITIONS,
  COOKIE_POLICY,
} from "@/data/contracts";

const VisaLogo = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-auto" fill="#1434CB" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.112 8.262L5.97 15.758H3.92L2.374 9.775c-.094-.368-.175-.503-.461-.658C1.447 8.864.677 8.627 0 8.479l.046-.217h3.3a.904.904 0 01.894.764l.817 4.338 2.018-5.102zm8.033 5.049c.008-1.979-2.736-2.088-2.717-2.972.006-.269.262-.555.822-.628a3.66 3.66 0 011.913.336l.34-1.59a5.207 5.207 0 00-1.814-.333c-1.917 0-3.266 1.02-3.278 2.479-.012 1.079.963 1.68 1.698 2.04.756.367 1.01.603 1.006.931-.005.504-.602.725-1.16.734-.975.015-1.54-.263-1.992-.473l-.351 1.642c.453.208 1.289.39 2.156.398 2.037 0 3.37-1.006 3.377-2.564m5.061 2.447H24l-1.565-7.496h-1.656a.883.883 0 00-.826.55l-2.909 6.946h2.036l.405-1.12h2.488zm-2.163-2.656l1.02-2.815.588 2.815zm-8.16-4.84l-1.603 7.496H8.34l1.605-7.496z" />
  </svg>
);

const MastercardLogo = () => (
  <svg viewBox="0 0 24 16" className="h-4 w-auto" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="8" r="7" fill="#EB001B" />
    <circle cx="16" cy="8" r="7" fill="#F79E1B" opacity="0.9" />
    <path d="M12 2.22A6.98 6.98 0 0 1 14.78 8 6.98 6.98 0 0 1 12 13.78 6.98 6.98 0 0 1 9.22 8 6.98 6.98 0 0 1 12 2.22z" fill="#FF5F00" />
  </svg>
);

const AmexLogo = () => (
  <svg viewBox="0 0 24 16" className="h-4 w-auto" fill="#0070CD" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="16" rx="2" fill="#0070cd" />
    <text x="3" y="11" fill="#FFFFFF" fontSize="6.5" fontWeight="bold" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="0.2">AMEX</text>
  </svg>
);

const MaestroLogo = () => (
  <svg viewBox="0 0 24 16" className="h-4 w-auto" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="8" r="7" fill="#EB001B" />
    <circle cx="16" cy="8" r="7" fill="#0070CD" opacity="0.9" />
    <path d="M12 2.22A6.98 6.98 0 0 1 14.78 8 6.98 6.98 0 0 1 12 13.78 6.98 6.98 0 0 1 9.22 8 6.98 6.98 0 0 1 12 2.22z" fill="#75187B" />
  </svg>
);

const TroyLogo = () => (
  <svg viewBox="0 0 42 16" className="h-4 w-auto" xmlns="http://www.w3.org/2000/svg">
    <text x="1" y="12" fill="#00B9C8" fontSize="11" fontWeight="900" fontFamily="system-ui, -apple-system, sans-serif" fontStyle="italic" letterSpacing="-0.5">troy</text>
    <path d="M31 3.5c2.5 0 4.5 2 4.5 4.5s-2 4.5-4.5 4.5h-2v-9h2z" fill="#FFC72C" opacity="0.85" />
    <path d="M33 5c2 0 3.5 1.5 3.5 3.5S35 12 33 12h-1.5v-7H33z" fill="#00B9C8" opacity="0.95" />
  </svg>
);

const defaultFooterData = {
  footerNewsletterIsShow: "true",
  footerNewsletterTitle: "Yeniliklerden Haberdar Olun",
  footerNewsletterDescription: "Yeni ürünler ve kampanyalardan ilk siz haberdar olun.",
  footerBrandDescription: "Geliştiriciler, mühendisler ve hobi tutkunları için en geniş elektronik bileşen çeşitliliği.",
  footerFastLinksTitle: "Hızlı Bağlantılar",
  footerCustomerServiceTitle: "Müşteri Hizmetleri",
  footerContactTitle: "İletişim",
  footerAddressText: "KINIKLI MAH. HÜSEYİN YILMAZ CAD.\nNO:67/4 D BLOK/ KAT:1 PAMUKKALE/ DENİZLİ",
  footerPhoneText: "+90 544 726 79 47",
  footerEmailText: "contact@zmrelektronik.com",
  footerCopyrightText: "",
  footerPaymentLogosIsShow: "true",
  footerPaymentLogosImgList: []
};

interface FooterProps {
  initialData?: any;
  initialContractsData?: any;
}

const Footer = ({ initialData, initialContractsData }: FooterProps) => {
  const { themeData } = useTheme();
  const [showPreliminaryModal, setShowPreliminaryModal] = useState(false);
  const [showDistanceSalesModal, setShowDistanceSalesModal] = useState(false);
  const [showKvkkModal, setShowKvkkModal] = useState(false);
  const [showCancellationModal, setShowCancellationModal] = useState(false);
  const [showCookiePolicyModal, setShowCookiePolicyModal] = useState(false);

  const [activeContractIndex, setActiveContractIndex] = useState<number | null>(null);

  const [data, setData] = useState<any>(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      return initialData;
    }
    return defaultFooterData;
  });

  const [contractsData, setContractsData] = useState<any>(() => {
    if (initialContractsData && Object.keys(initialContractsData).length > 0) {
      return initialContractsData;
    }
    return { contractsList: [] };
  });

  const rawEmail = data.footerEmailText || defaultFooterData.footerEmailText;
  const footerEmailText = rawEmail === "contact@zmrelektronik.com"
    ? (typeof window !== "undefined" ? `contact@${window.location.hostname.replace("www.", "")}` : "contact@zmrelektronik.com")
    : rawEmail;

  const personalizeContractText = (text: string, siteName: string, email: string) => {
    if (typeof window === "undefined") return text;
    const host = window.location.hostname.replace("www.", "");
    const name = siteName || "Mağaza";
    const mail = email || `contact@${host}`;

    return text
      .replace(/Zmrelektronik/g, name)
      .replace(/ZÜMER ARGE DANIŞMANLIK SAN\. VE TİC\. LTD\. ŞTİ\./g, name.toUpperCase())
      .replace(/Zümer Arge Dan\. San\. Tic\. Ltd\. Şti\./g, name)
      .replace(/zmrelektronik\.com/g, host)
      .replace(/contact@zmrelektronik\.com/g, mail);
  };

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'THEME_UPDATE') {
        const { objectId, value } = event.data;

        // Support full footer update
        if ((event.data.key === "footer" || event.data.key === "Footer") && value) {
          setData(value);
          return;
        }

        // Support direct list updates
        if ((event.data.key === "footerPaymentLogosImgList" || event.data.key === "FooterPaymentLogosImgList") && Array.isArray(value)) {
          setData((prevData: any) => ({
            ...prevData,
            footerPaymentLogosImgList: value
          }));
          return;
        }

        // Support direct list updates for contractsList
        if ((event.data.key === "contractsList" || event.data.key === "ContractsList") && Array.isArray(value)) {
          setContractsData((prevData: any) => ({
            ...prevData,
            contractsList: value
          }));
          return;
        }

        // Update contractsList list items
        setContractsData((prevData: any) => {
          const updated = { ...prevData };
          let isListUpdated = false;

          for (const key of Object.keys(updated)) {
            if (Array.isArray(updated[key])) {
              const match = typeof objectId === 'string' ? objectId.match(/_(\d+)$/) : null;
              if (match) {
                const targetIndex = parseInt(match[1]);
                let newList = [...updated[key]];

                while (newList.length <= targetIndex) {
                  const nextIndex = newList.length;
                  newList.push({
                    [`contractTitle_${nextIndex}`]: "",
                    [`contractDetail_${nextIndex}`]: ""
                  });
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
          }
          return updated;
        });

        setData((prevData: any) => {
          const updated = { ...prevData };
          let isListUpdated = false;

          // 1. LIST alanlarını kontrol et ve güncelle
          for (const key of Object.keys(updated)) {
            if (Array.isArray(updated[key])) {
              const match = typeof objectId === 'string' ? objectId.match(/_(\d+)$/) : null;
              if (match) {
                const targetIndex = parseInt(match[1]);
                let newList = [...updated[key]];

                // Expand list if needed
                while (newList.length <= targetIndex) {
                  const nextIndex = newList.length;
                  newList.push({
                    [`footerPaymentLogoImg_${nextIndex}`]: ""
                  });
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
          }

          // 2. Tekil (normal) alanları güncelle
          if (!isListUpdated) {
            if (objectId === "footerNewsletterIsShow") updated["footerNewsletterIsShow"] = value;
            if (objectId === "footerNewsletterTitle") updated["footerNewsletterTitle"] = value;
            if (objectId === "footerNewsletterDescription") updated["footerNewsletterDescription"] = value;
            if (objectId === "footerBrandDescription") updated["footerBrandDescription"] = value;
            if (objectId === "footerFastLinksTitle") updated["footerFastLinksTitle"] = value;
            if (objectId === "footerCustomerServiceTitle") updated["footerCustomerServiceTitle"] = value;
            if (objectId === "footerContactTitle") updated["footerContactTitle"] = value;
            if (objectId === "footerAddressText") updated["footerAddressText"] = value;
            if (objectId === "footerPhoneText") updated["footerPhoneText"] = value;
            if (objectId === "footerEmailText") updated["footerEmailText"] = value;
            if (objectId === "footerCopyrightText") updated["footerCopyrightText"] = value;
            if (objectId === "footerPaymentLogosIsShow") updated["footerPaymentLogosIsShow"] = value;
          }

          return updated;
        });
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <>
      <footer className="bg-[#1a1a2e] text-[#6b6b7b] mt-auto">
        {/* Newsletter strip */}
        {String(data.footerNewsletterIsShow) === "true" && (
          <div id="footerNewsletterIsShow" data-id="footerNewsletterIsShow" className="border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <h3 data-id="footerNewsletterTitle" className="text-white font-semibold text-sm mb-1">
                    {data.footerNewsletterTitle || defaultFooterData.footerNewsletterTitle}
                  </h3>
                  <p data-id="footerNewsletterDescription" className="text-[#6b6b7b] text-xs">
                    {data.footerNewsletterDescription || defaultFooterData.footerNewsletterDescription}
                  </p>
                </div>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 bg-[#c9a84c] text-[#1a1a2e] px-6 py-2.5 rounded-full text-xs font-semibold hover:bg-[#dfc373] transition-all duration-300"
                >
                  Üye Ol
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div>
              <Link href="/" className="flex items-center gap-2 mb-5">
                <img
                  id="Logo"
                  data-id="Logo"
                  src={themeData.Logo || logo.src}
                  alt={`${themeData.SiteName} Logo`}
                  className="w-8 h-8 object-contain"
                />
                <span id="SiteName" data-id="SiteName" className="text-lg font-bold text-white tracking-tight">
                  {themeData.SiteName}
                </span>
              </Link>
              <p data-id="footerBrandDescription" className="text-xs mb-5 leading-relaxed text-[#6b6b7b]">
                {data.footerBrandDescription || defaultFooterData.footerBrandDescription}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 data-id="footerFastLinksTitle" className="text-white text-xs font-semibold mb-5 tracking-[0.15em] uppercase">
                {data.footerFastLinksTitle || defaultFooterData.footerFastLinksTitle}
              </h3>
              <ul className="space-y-2.5 text-xs">
                {[
                  { to: "/", label: "Ana Sayfa" },
                  { to: "/products", label: "Tüm Ürünler" },
                  { to: "/about", label: "Hakkımızda" },
                  { to: "/contact", label: "İletişim" },
                  { to: "/faq", label: "SSS" },
                ].map(({ to, label }) => (
                  <li key={to}>
                    <Link
                      href={to}
                      className="text-[#6b6b7b] hover:text-[#c9a84c] transition-colors duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Support */}
            <div>
              <h3 data-id="footerCustomerServiceTitle" className="text-white text-xs font-semibold mb-5 tracking-[0.15em] uppercase">
                {data.footerCustomerServiceTitle || defaultFooterData.footerCustomerServiceTitle}
              </h3>
              <ul className="space-y-2.5 text-xs">
                {contractsData.contractsList && contractsData.contractsList.length > 0 ? (
                  contractsData.contractsList.map((item: any, index: number) => {
                    const titleKey = `contractTitle_${index}`;
                    const title = item[titleKey] || "";
                    return (
                      <li key={index}>
                        <button
                          onClick={() => setActiveContractIndex(index)}
                          data-id={titleKey}
                          className="text-[#6b6b7b] hover:text-[#c9a84c] transition-colors duration-200 text-left"
                        >
                          {title}
                        </button>
                      </li>
                    );
                  })
                ) : (
                  <>
                    <li>
                      <button
                        onClick={() => setShowKvkkModal(true)}
                        className="text-[#6b6b7b] hover:text-[#c9a84c] transition-colors duration-200 text-left"
                      >
                        KVKK ve Gizlilik Politikası
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => setShowCookiePolicyModal(true)}
                        className="text-[#6b6b7b] hover:text-[#c9a84c] transition-colors duration-200 text-left"
                      >
                        Çerez Politikası
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => setShowPreliminaryModal(true)}
                        className="text-[#6b6b7b] hover:text-[#c9a84c] transition-colors duration-200 text-left"
                      >
                        Ön Bilgilendirme Formu
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => setShowDistanceSalesModal(true)}
                        className="text-[#6b6b7b] hover:text-[#c9a84c] transition-colors duration-200 text-left"
                      >
                        Mesafeli Satış Sözleşmesi
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => setShowCancellationModal(true)}
                        className="text-[#6b6b7b] hover:text-[#c9a84c] transition-colors duration-200 text-left"
                      >
                        İptal ve İade Şartları
                      </button>
                    </li>
                  </>
                )}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 data-id="footerContactTitle" className="text-white text-xs font-semibold mb-5 tracking-[0.15em] uppercase">
                {data.footerContactTitle || defaultFooterData.footerContactTitle}
              </h3>
              <ul className="space-y-4 text-xs">
                <li className="flex items-start space-x-3">
                  <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-3 h-3 text-[#c9a84c]" />
                  </div>
                  <span data-id="footerAddressText" className="text-[#6b6b7b] leading-relaxed whitespace-pre-line">
                    {data.footerAddressText || defaultFooterData.footerAddressText}
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                    <Phone className="w-3 h-3 text-[#c9a84c]" />
                  </div>
                  <a
                    href={`tel:${(data.footerPhoneText || defaultFooterData.footerPhoneText).replace(/\s+/g, '')}`}
                    data-id="footerPhoneText"
                    className="text-[#6b6b7b] hover:text-[#c9a84c] transition-colors"
                  >
                    {data.footerPhoneText || defaultFooterData.footerPhoneText}
                  </a>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                    <Mail className="w-3 h-3 text-[#c9a84c]" />
                  </div>
                  <a
                    href={`mailto:${footerEmailText}`}
                    data-id="footerEmailText"
                    className="text-[#6b6b7b] hover:text-[#c9a84c] transition-colors"
                  >
                    {footerEmailText}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/5 mt-10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col gap-1 text-center md:text-left">
              <p data-id="footerCopyrightText" className="text-[11px] text-[#6b6b7b]/60">
                {data.footerCopyrightText ? (
                  data.footerCopyrightText.includes("©") || data.footerCopyrightText.toLowerCase().includes("copyright")
                    ? data.footerCopyrightText
                    : `© ${data.footerCopyrightText}`
                ) : (
                  `© 2024 ${themeData.SiteName}. Tüm hakları saklıdır.`
                )}
              </p>
              <p className="text-[11px] text-[#6b6b7b]/60">
                Bu e-ticaret sitesi{" "}
                <a
                  href="https://www.ticaretyolum.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#c9a84c] transition-colors duration-200"
                >
                  Ticaretyolum
                </a>{" "}
                altyapısı ile geliştirilmiştir.
              </p>
            </div>

            {String(data.footerPaymentLogosIsShow) === "true" && (
              <div className="flex flex-col md:flex-row items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                {/* Payment Methods */}
                <div className="flex items-center gap-2" id="footerPaymentLogosIsShow" data-id="footerPaymentLogosIsShow">
                  {data.footerPaymentLogosImgList && data.footerPaymentLogosImgList.length > 0 ? (
                    data.footerPaymentLogosImgList.map((item: any, index: number) => {
                      const imgKey = `footerPaymentLogoImg_${index}`;
                      const imgSrc = item[imgKey];
                      return (
                        <div key={index} className="bg-white rounded p-1 flex items-center justify-center h-7 w-11 shadow-sm border border-white/5">
                          <img
                            data-id={`footerPaymentLogoImg_${index}`}
                            src={imgSrc || "/assets/placeholder.png"}
                            alt={`Payment Logo ${index}`}
                            className="h-full w-auto object-contain"
                          />
                        </div>
                      );
                    })
                  ) : (
                    <>
                      <div className="bg-white rounded p-1 flex items-center justify-center h-7 w-11 shadow-sm border border-white/5" title="Visa">
                        <VisaLogo />
                      </div>
                      <div className="bg-white rounded p-1 flex items-center justify-center h-7 w-11 shadow-sm border border-white/5" title="Mastercard">
                        <MastercardLogo />
                      </div>
                      <div className="bg-white rounded p-1 flex items-center justify-center h-7 w-11 shadow-sm border border-white/5" title="American Express">
                        <AmexLogo />
                      </div>
                      <div className="bg-white rounded p-1 flex items-center justify-center h-7 w-11 shadow-sm border border-white/5" title="Maestro">
                        <MaestroLogo />
                      </div>
                      <div className="bg-white rounded p-1 flex items-center justify-center h-7 w-11 shadow-sm border border-white/5" title="Troy">
                        <TroyLogo />
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </footer>

      {/* Ön Bilgilendirme Formu Modal */}
      <ModalComponent
        isOpen={showPreliminaryModal}
        onClose={() => setShowPreliminaryModal(false)}
        title="Ön Bilgilendirme Formu"
        size="lg"
      >
        <div className="p-4 bg-[#f7f5f0] rounded-lg border border-[#e8e6e1] text-sm text-[#1a1a2e] leading-relaxed font-sans whitespace-pre-wrap">
          {personalizeContractText(PRELIMINARY_INFORMATION_FORM, themeData.SiteName, footerEmailText)}
        </div>
        <div className="flex justify-end pt-4">
          <button
            onClick={() => setShowPreliminaryModal(false)}
            className="bg-[#1a1a2e] text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-[#2d2d44] transition"
          >
            Kapat
          </button>
        </div>
      </ModalComponent>

      {/* Mesafeli Satış Sözleşmesi Modal */}
      <ModalComponent
        isOpen={showDistanceSalesModal}
        onClose={() => setShowDistanceSalesModal(false)}
        title="Mesafeli Satış Sözleşmesi"
        size="lg"
      >
        <div className="p-4 bg-[#f7f5f0] rounded-lg border border-[#e8e6e1] text-sm text-[#1a1a2e] leading-relaxed font-sans whitespace-pre-wrap">
          {personalizeContractText(DISTANCE_SALES_AGREEMENT, themeData.SiteName, footerEmailText)}
        </div>
        <div className="flex justify-end pt-4">
          <button
            onClick={() => setShowDistanceSalesModal(false)}
            className="bg-[#1a1a2e] text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-[#2d2d44] transition"
          >
            Kapat
          </button>
        </div>
      </ModalComponent>

      {/* KVKK Modal */}
      <ModalComponent
        isOpen={showKvkkModal}
        onClose={() => setShowKvkkModal(false)}
        title="KVKK Aydınlatma Metni ve Gizlilik Politikası"
        size="lg"
      >
        <div className="p-4 bg-[#f7f5f0] rounded-lg border border-[#e8e6e1] text-sm text-[#1a1a2e] leading-relaxed font-sans whitespace-pre-wrap">
          {personalizeContractText(KVKK_TEXT, themeData.SiteName, footerEmailText)}
        </div>
        <div className="flex justify-end pt-4">
          <button
            onClick={() => setShowKvkkModal(false)}
            className="bg-[#1a1a2e] text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-[#2d2d44] transition"
          >
            Kapat
          </button>
        </div>
      </ModalComponent>

      {/* İptal ve İade Modal */}
      <ModalComponent
        isOpen={showCancellationModal}
        onClose={() => setShowCancellationModal(false)}
        title="İptal, İade ve Cayma Hakkı Şartları"
        size="lg"
      >
        <div className="p-4 bg-[#f7f5f0] rounded-lg border border-[#e8e6e1] text-sm text-[#1a1a2e] leading-relaxed font-sans whitespace-pre-wrap">
          {personalizeContractText(CANCELLATION_AND_RETURN_CONDITIONS, themeData.SiteName, footerEmailText)}
        </div>
        <div className="flex justify-end pt-4">
          <button
            onClick={() => setShowCancellationModal(false)}
            className="bg-[#1a1a2e] text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-[#2d2d44] transition"
          >
            Kapat
          </button>
        </div>
      </ModalComponent>

      {/* Çerez Politikası Modal */}
      <ModalComponent
        isOpen={showCookiePolicyModal}
        onClose={() => setShowCookiePolicyModal(false)}
        title="Çerez Politikası"
        size="lg"
      >
        <div className="p-4 bg-[#f7f5f0] rounded-lg border border-[#e8e6e1] text-sm text-[#1a1a2e] leading-relaxed font-sans whitespace-pre-wrap">
          {personalizeContractText(COOKIE_POLICY, themeData.SiteName, footerEmailText)}
        </div>
        <div className="flex justify-end pt-4">
          <button
            onClick={() => setShowCookiePolicyModal(false)}
            className="bg-[#1a1a2e] text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-[#2d2d44] transition"
          >
            Kapat
          </button>
        </div>
      </ModalComponent>

      {/* Dinamik Sözleşme Modalı */}
      {activeContractIndex !== null && (
        <ModalComponent
          isOpen={activeContractIndex !== null}
          onClose={() => setActiveContractIndex(null)}
          title={
            contractsData.contractsList?.[activeContractIndex]?.[
              `contractTitle_${activeContractIndex}`
            ] || ""
          }
          size="lg"
        >
          <div
            data-id={`contractDetail_${activeContractIndex}`}
            className="p-4 bg-[#f7f5f0] rounded-lg border border-[#e8e6e1] text-sm text-[#1a1a2e] leading-relaxed font-sans whitespace-pre-wrap"
          >
            {personalizeContractText(
              contractsData.contractsList?.[activeContractIndex]?.[
                `contractDetail_${activeContractIndex}`
              ] || "",
              themeData.SiteName,
              footerEmailText
            )}
          </div>
          <div className="flex justify-end pt-4">
            <button
              onClick={() => setActiveContractIndex(null)}
              className="bg-[#1a1a2e] text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-[#2d2d44] transition"
            >
              Kapat
            </button>
          </div>
        </ModalComponent>
      )}
    </>
  );
};

export default Footer;
