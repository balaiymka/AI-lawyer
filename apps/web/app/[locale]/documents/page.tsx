import { notFound } from "next/navigation";

import { TemplateGallery } from "@/components/documents/TemplateGallery";
import { PageHeader } from "@/components/layout/PageHeader";
import { getDictionary, isLocale } from "@/lib/i18n";

export default async function DocumentsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <div className="space-y-8 pt-4">
      <PageHeader eyebrow={t.brandSub} title={t.docs.title} subtitle={t.docs.subtitle} />
      <TemplateGallery t={t} locale={locale} />
    </div>
  );
}
