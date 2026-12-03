import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Onest } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import "../globals.css";
import { Providers } from "@/app/providers";
import { Header } from "@/components/layout/Header";
import { TabBar } from "@/components/layout/TabBar";
import { getDictionary, isLocale, locales } from "@/lib/i18n";

// cyrillic-ext содержит казахские буквы ә ғ қ ң ө ұ ү һ і
// Onest — гротеск для текста и заголовков; Cormorant Garamond Italic — редакционные акценты
const onest = Onest({ subsets: ["latin", "cyrillic", "cyrillic-ext"], variable: "--font-onest", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin", "cyrillic", "cyrillic-ext"], weight: ["500", "600"], style: ["italic"], variable: "--font-cormorant", display: "swap" });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return { title: t.meta.title, description: t.meta.description };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fa" },
    { media: "(prefers-color-scheme: dark)", color: "#080f1e" },
  ],
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <html lang={locale} className={`${onest.variable} ${cormorant.variable}`} suppressHydrationWarning>
      <body className="font-sans">
        <Providers>
          <Header locale={locale} t={t} />
          {children}
          <TabBar locale={locale} t={t} />
        </Providers>
      </body>
    </html>
  );
}
