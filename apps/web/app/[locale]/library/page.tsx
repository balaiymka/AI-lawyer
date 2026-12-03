import { notFound } from "next/navigation";
import { Suspense } from "react";

import { PageHeader } from "@/components/layout/PageHeader";
import { LawReader } from "@/components/library/LawReader";
import { getDictionary, isLocale } from "@/lib/i18n";

export default async function LibraryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <div className="space-y-6 pt-4">
      <PageHeader eyebrow={t.brandSub} title={t.lib.title} subtitle={t.lib.subtitle} />
      <Suspense>
        <LawReader t={t} locale={locale} />
      </Suspense>
    </div>
  );
}
