"use client";

import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import ContactForm from "./ContactForm";

interface Props {
  initialData: any; // API'den gelen ham veri
}

const defaultContactData = {
  contactCardBgColor: "",
  contactMainTitle: "İletişim Bilgileri",
  contactDescription: "Sorularınız, iş birlikleriniz veya destek talepleriniz için bize ulaşabilirsiniz.",
  contactAddressTitle: "Butik Adresi",
  contactAddressDetail: "Kınıklı Mah. Hüseyin Yılmaz Cad.\nNo:67/4 D Blok / Kat:1 Pamukkale / Denizli",
  contactPhoneTitle: "Müşteri Hattı",
  contactPhoneValue: "+90 544 726 79 47",
  contactPhoneHours: "Hafta içi & Cumartesi: 09:00 - 18:00",
  contactEmailTitle: "E-posta",
  contactEmailValue: "contact@zmrelektronik.com",
  contactEmailDescription: "Tüm maillere 24 saat içinde dönüş yapıyoruz.",
  contactWorkingHoursTitle: "Çalışma Saatleri",
  contactWeekdaysLabel: "Pazartesi - Cuma",
  contactWeekdaysHours: "09:00 - 18:00",
  contactSaturdayLabel: "Cumartesi",
  contactSaturdayHours: "10:00 - 16:00",
  contactSundayLabel: "Pazar",
  contactSundayHours: "Kapalı"
};

export default function ContactClient({ initialData }: Props) {
  const [data, setData] = useState<any>(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      return {
        ...initialData
      };
    }
    return {
      ...defaultContactData
    };
  });

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === "THEME_UPDATE") {
        const { objectId, value } = event.data;

        // Support full category/component updates
        if ((event.data.key === "contact" || event.data.key === "Contact") && value) {
          setData(value);
          return;
        }

        setData((prevData: any) => {
          const updated = { ...prevData };
          if (objectId === "contactCardBgColor") updated["contactCardBgColor"] = value;
          if (objectId === "contactMainTitle") updated["contactMainTitle"] = value;
          if (objectId === "contactDescription") updated["contactDescription"] = value;
          if (objectId === "contactAddressTitle") updated["contactAddressTitle"] = value;
          if (objectId === "contactAddressDetail") updated["contactAddressDetail"] = value;
          if (objectId === "contactPhoneTitle") updated["contactPhoneTitle"] = value;
          if (objectId === "contactPhoneValue") updated["contactPhoneValue"] = value;
          if (objectId === "contactPhoneHours") updated["contactPhoneHours"] = value;
          if (objectId === "contactEmailTitle") updated["contactEmailTitle"] = value;
          if (objectId === "contactEmailValue") updated["contactEmailValue"] = value;
          if (objectId === "contactEmailDescription") updated["contactEmailDescription"] = value;
          if (objectId === "contactWorkingHoursTitle") updated["contactWorkingHoursTitle"] = value;
          if (objectId === "contactWeekdaysLabel") updated["contactWeekdaysLabel"] = value;
          if (objectId === "contactWeekdaysHours") updated["contactWeekdaysHours"] = value;
          if (objectId === "contactSaturdayLabel") updated["contactSaturdayLabel"] = value;
          if (objectId === "contactSaturdayHours") updated["contactSaturdayHours"] = value;
          if (objectId === "contactSundayLabel") updated["contactSundayLabel"] = value;
          if (objectId === "contactSundayHours") updated["contactSundayHours"] = value;
          return updated;
        });
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const contactCardBgColor = data.contactCardBgColor || defaultContactData.contactCardBgColor;
  const contactMainTitle = data.contactMainTitle || defaultContactData.contactMainTitle;
  const contactDescription = data.contactDescription || defaultContactData.contactDescription;
  const contactAddressTitle = data.contactAddressTitle || defaultContactData.contactAddressTitle;
  const contactAddressDetail = data.contactAddressDetail || defaultContactData.contactAddressDetail;
  const contactPhoneTitle = data.contactPhoneTitle || defaultContactData.contactPhoneTitle;
  const contactPhoneValue = data.contactPhoneValue || defaultContactData.contactPhoneValue;
  const contactPhoneHours = data.contactPhoneHours || defaultContactData.contactPhoneHours;
  const contactEmailTitle = data.contactEmailTitle || defaultContactData.contactEmailTitle;
  const rawEmail = data.contactEmailValue || defaultContactData.contactEmailValue;
  const contactEmailValue = rawEmail === "contact@zmrelektronik.com"
    ? (typeof window !== "undefined" ? `contact@${window.location.hostname.replace("www.", "")}` : "contact@zmrelektronik.com")
    : rawEmail;
  const contactEmailDescription = data.contactEmailDescription || defaultContactData.contactEmailDescription;
  const contactWorkingHoursTitle = data.contactWorkingHoursTitle || defaultContactData.contactWorkingHoursTitle;
  const contactWeekdaysLabel = data.contactWeekdaysLabel || defaultContactData.contactWeekdaysLabel;
  const contactWeekdaysHours = data.contactWeekdaysHours || defaultContactData.contactWeekdaysHours;
  const contactSaturdayLabel = data.contactSaturdayLabel || defaultContactData.contactSaturdayLabel;
  const contactSaturdayHours = data.contactSaturdayHours || defaultContactData.contactSaturdayHours;
  const contactSundayLabel = data.contactSundayLabel || defaultContactData.contactSundayLabel;
  const contactSundayHours = data.contactSundayHours || defaultContactData.contactSundayHours;

  // If the background color is empty or #000000 (which is often the default/unset value in DB color pickers),
  // we let it default to the theme's white background so we do not break layout/color palette.
  const isCustomBg = contactCardBgColor && contactCardBgColor !== "#000000" && contactCardBgColor !== "#000";

  return (
    <div className="min-h-screen bg-[#fdf8f5] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-16 md:mb-20">
          <p className="text-[11px] font-semibold text-[#b76e79] tracking-[0.2em] uppercase mb-3">
            Bize Ulaşın
          </p>
          <h1 className="text-3xl md:text-5xl font-bold text-[#2d2d2d] tracking-tight">
            İletişim
          </h1>
          <div className="w-12 h-[1px] bg-[#b76e79] mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* İletişim Bilgileri (5 cols on lg) */}
          <div className="lg:col-span-5">
            <div 
              className="bg-white rounded-3xl border border-[#f0e6df] p-8 md:p-10 shadow-sm space-y-8"
              style={{ backgroundColor: isCustomBg ? contactCardBgColor : undefined }}
            >
              {/* Hidden elements for exact data-id bindings of background properties */}
              <span data-id="contactCardBgColor" id="contactCardBgColor" className="hidden">{contactCardBgColor}</span>

              <div>
                <h2 data-id="contactMainTitle" id="contactMainTitle" className="text-xl font-bold text-[#2d2d2d] tracking-tight mb-2">
                  {contactMainTitle}
                </h2>
                <p data-id="contactDescription" id="contactDescription" className="text-xs text-[#8a7e78] whitespace-pre-line">
                  {contactDescription}
                </p>
              </div>

              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-[#fdf8f5] rounded-2xl flex items-center justify-center shrink-0 border border-[#f0e6df]/50">
                  <MapPin className="w-5 h-5 text-[#b76e79]" />
                </div>
                <div>
                  <h3 data-id="contactAddressTitle" id="contactAddressTitle" className="text-sm font-bold text-[#2d2d2d] mb-1">
                    {contactAddressTitle}
                  </h3>
                  <p data-id="contactAddressDetail" id="contactAddressDetail" className="text-xs text-[#8a7e78] leading-relaxed whitespace-pre-line">
                    {contactAddressDetail}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-[#fdf8f5] rounded-2xl flex items-center justify-center shrink-0 border border-[#f0e6df]/50">
                  <Phone className="w-5 h-5 text-[#b76e79]" />
                </div>
                <div>
                  <h3 data-id="contactPhoneTitle" id="contactPhoneTitle" className="text-sm font-bold text-[#2d2d2d] mb-1">
                    {contactPhoneTitle}
                  </h3>
                  <p className="text-xs text-[#8a7e78]">
                    <a href={`tel:${contactPhoneValue}`} data-id="contactPhoneValue" id="contactPhoneValue" className="hover:text-[#b76e79] font-medium transition-colors">
                      {contactPhoneValue}
                    </a>
                  </p>
                  <p data-id="contactPhoneHours" id="contactPhoneHours" className="text-[10px] text-[#b5aca6] mt-0.5">
                    {contactPhoneHours}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-[#fdf8f5] rounded-2xl flex items-center justify-center shrink-0 border border-[#f0e6df]/50">
                  <Mail className="w-5 h-5 text-[#b76e79]" />
                </div>
                <div>
                  <h3 data-id="contactEmailTitle" id="contactEmailTitle" className="text-sm font-bold text-[#2d2d2d] mb-1">
                    {contactEmailTitle}
                  </h3>
                  <p className="text-xs text-[#8a7e78]">
                    <a href={`mailto:${contactEmailValue}`} data-id="contactEmailValue" id="contactEmailValue" className="hover:text-[#b76e79] font-medium transition-colors">
                      {contactEmailValue}
                    </a>
                  </p>
                  <p data-id="contactEmailDescription" id="contactEmailDescription" className="text-[10px] text-[#b5aca6] mt-0.5">
                    {contactEmailDescription}
                  </p>
                </div>
              </div>

              {/* Çalışma Saatleri */}
              <div className="pt-6 border-t border-[#f0e6df] space-y-4">
                <h3 data-id="contactWorkingHoursTitle" id="contactWorkingHoursTitle" className="text-sm font-bold text-[#2d2d2d] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#b76e79]" />
                  {contactWorkingHoursTitle}
                </h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-[#f7f0eb]">
                    <span data-id="contactWeekdaysLabel" id="contactWeekdaysLabel" className="text-[#8a7e78]">{contactWeekdaysLabel}</span>
                    <span data-id="contactWeekdaysHours" id="contactWeekdaysHours" className="font-semibold text-[#2d2d2d]">{contactWeekdaysHours}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#f7f0eb]">
                    <span data-id="contactSaturdayLabel" id="contactSaturdayLabel" className="text-[#8a7e78]">{contactSaturdayLabel}</span>
                    <span data-id="contactSaturdayHours" id="contactSaturdayHours" className="font-semibold text-[#2d2d2d]">{contactSaturdayHours}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span data-id="contactSundayLabel" id="contactSundayLabel" className="text-[#8a7e78]">{contactSundayLabel}</span>
                    <span data-id="contactSundayHours" id="contactSundayHours" className="font-semibold text-[#b76e79]">{contactSundayHours}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* İletişim Formu (7 cols on lg) */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
