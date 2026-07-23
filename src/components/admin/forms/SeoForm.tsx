"use client";

import { useState } from "react";
import { FormField } from "@/components/admin/FormField";
import { TextAreaField } from "@/components/admin/TextAreaField";
import { FormActions } from "@/components/admin/FormActions";
import { MediaUrlField } from "@/components/admin/form-utils";

type SeoFormProps = {
  initial: Record<string, unknown>;
};

export function SeoForm({ initial }: SeoFormProps) {
  const [seoTitle, setSeoTitle] = useState(String(initial.seoTitle ?? ""));
  const [seoDescription, setSeoDescription] = useState(String(initial.seoDescription ?? ""));
  const [seoKeywords, setSeoKeywords] = useState(String(initial.seoKeywords ?? ""));
  const [ogImage, setOgImage] = useState(String(initial.ogImage ?? ""));

  const payload = { seoTitle, seoDescription, seoKeywords, ogImage };

  return (
    <form className="space-y-8">
      <div className="glass rounded-2xl p-6 space-y-5">
        <FormField label="SEO Title" name="seoTitle" value={seoTitle} onChange={setSeoTitle} />
        <TextAreaField label="SEO Description" name="seoDescription" value={seoDescription} onChange={setSeoDescription} rows={3} />
        <TextAreaField label="SEO Keywords" name="seoKeywords" value={seoKeywords} onChange={setSeoKeywords} rows={2} hint="Comma-separated keywords" />
        <MediaUrlField label="OG Image" name="ogImage" value={ogImage} onChange={setOgImage} folder="seo" />
      </div>

      <FormActions apiPath="/api/admin/settings" method="PUT" redirectTo="/admin/seo" payload={payload} />
    </form>
  );
}
