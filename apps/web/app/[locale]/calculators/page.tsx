import { notFound } from "next/navigation";
import { Suspense } from "react";

import { CalculatorTabs } from "@/components/calculators/CalculatorTabs";
import { PageHeader } from "@/components/layout/PageHeader";
import { getDictionary, isLocale } from "@/lib/i18n";

export default async function CalculatorsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <div className="space-y-6 pt-4">
      <PageHeader eyebrow={t.brandSub} title={t.calc.title} subtitle={t.calc.subtitle} />
      <Suspense>
        <CalculatorTabs t={t} locale={locale} />
      </Suspense>
    </div>
  );
}
