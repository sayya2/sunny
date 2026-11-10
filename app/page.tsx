"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const SUPPORTED = ['en', 'de', 'ru', 'es', 'zh'] as const;
const STORAGE_KEY = 'sp-locale';

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && (SUPPORTED as readonly string[]).includes(stored)) {
      router.replace(`/${stored}`);
      return;
    }
    const browserLang = navigator.language.split('-')[0];
    const locale = (SUPPORTED as readonly string[]).includes(browserLang)
      ? browserLang
      : 'en';
    localStorage.setItem(STORAGE_KEY, locale);
    router.replace(`/${locale}`);
  }, [router]);

  return null;
}
