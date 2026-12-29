"use client";

import { createContext, useContext, useState } from "react";

export type LocaleCode = "en" | "fa" | "ar";

interface LocaleLabels {
  home: string;
  about: string;
  projects: string;
  news: string;
  contact: string;
  clickProjects: string;
  clickAbout: string;
  clickNews: string;
}

const LABELS: Record<LocaleCode, LocaleLabels> = {
  en: {
    home: "Home",
    about: "About",
    projects: "Projects",
    news: "News",
    contact: "Contact",
    clickProjects: "Click to see all projects ←",
    clickAbout: "Click to learn about us ←",
    clickNews: "Click to read all news ←",
  },
  fa: {
    home: "خانه",
    about: "درباره ما",
    projects: "پروژه‌ها",
    news: "اخبار",
    contact: "تماس",
    clickProjects: "مشاهده تمام پروژه‌ها ←",
    clickAbout: "آشنایی با الیاس ←",
    clickNews: "مشاهده تمام اخبار ←",
  },
  ar: {
    home: "الرئيسية",
    about: "عن المكتب",
    projects: "المشاريع",
    news: "الأخبار",
    contact: "اتصل بنا",
    clickProjects: "عرض جميع المشاريع ←",
    clickAbout: "تعرف على المكتب ←",
    clickNews: "قراءة جميع الأخبار ←",
  },
};

interface LanguageContextValue {
  locale: LocaleCode;
  setLocale: (code: LocaleCode) => void;
  labels: LocaleLabels;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => {},
  labels: LABELS.en,
  isRtl: false,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<LocaleCode>("en");
  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        labels: LABELS[locale],
        isRtl: locale !== "en",
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
