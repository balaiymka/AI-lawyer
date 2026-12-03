import { notFound } from "next/navigation";

import { AskSection } from "@/components/landing/AskSection";
import { Bento } from "@/components/landing/Bento";
import { DemoSequence } from "@/components/landing/DemoSequence";
import { Finale } from "@/components/landing/Finale";
import { Hero } from "@/components/landing/Hero";
import { LawStrip } from "@/components/landing/LawStrip";
import { ScenarioCarousel } from "@/components/landing/ScenarioCarousel";
import { SmoothScroll } from "@/components/landing/SmoothScroll";
import { Steps } from "@/components/landing/Steps";
import { getDictionary, isLocale } from "@/lib/i18n";

// Главная: тёмные и светлые секции чередуются, у каждой своя визуальная идея.
export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <SmoothScroll />
      <Hero t={t} locale={locale} />
      <AskSection t={t} />
      <ScenarioCarousel t={t} locale={locale} />
      <Bento t={t} locale={locale} />
      <DemoSequence t={t} />
      <LawStrip t={t} locale={locale} />
      <Steps t={t} />
      <Finale t={t} locale={locale} />
    </>
  );
}
