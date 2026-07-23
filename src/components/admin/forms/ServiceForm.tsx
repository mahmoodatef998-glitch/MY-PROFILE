"use client";

import { useState } from "react";
import { FormField } from "@/components/admin/FormField";
import { TextAreaField } from "@/components/admin/TextAreaField";
import { ToggleField } from "@/components/admin/ToggleField";
import { FormActions } from "@/components/admin/FormActions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { arrayToLines, linesToArray } from "@/components/admin/form-utils";
import { slugify } from "@/lib/utils";

type ServiceFormProps = {
  initial?: Record<string, unknown>;
  id?: string;
};

export function ServiceForm({ initial, id }: ServiceFormProps) {
  const [title, setTitle] = useState(String(initial?.title ?? ""));
  const [slug, setSlug] = useState(String(initial?.slug ?? ""));
  const [subtitle, setSubtitle] = useState(String(initial?.subtitle ?? ""));
  const [description, setDescription] = useState(String(initial?.description ?? ""));
  const [icon, setIcon] = useState(String(initial?.icon ?? "Layers"));
  const [features, setFeatures] = useState(arrayToLines(initial?.features as string[]));
  const [published, setPublished] = useState(Boolean(initial?.published ?? true));
  const [order, setOrder] = useState(Number(initial?.order ?? 0));

  const payload = {
    title,
    slug: slug || slugify(title),
    subtitle,
    description,
    icon,
    features: linesToArray(features),
    published,
    order,
  };

  return (
    <form className="space-y-8">
      <div className="glass rounded-2xl p-6 space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <FormField label="Title" name="title" value={title} onChange={setTitle} required />
          <FormField label="Slug" name="slug" value={slug} onChange={setSlug} />
          <FormField label="Subtitle" name="subtitle" value={subtitle} onChange={setSubtitle} />
          <FormField label="Icon" name="icon" value={icon} onChange={setIcon} hint="Lucide icon name" />
          <FormField label="Order" name="order" type="number" value={order} onChange={(v) => setOrder(Number(v))} />
        </div>
        <TextAreaField label="Description" name="description" value={description} onChange={setDescription} rows={4} required />
        <TextAreaField label="Features" name="features" value={features} onChange={setFeatures} rows={5} hint="One per line" />
        <ToggleField label="Published" name="published" checked={published} onChange={setPublished} />
      </div>

      <FormActions
        apiPath={id ? `/api/admin/services/${id}` : "/api/admin/services"}
        method={id ? "PUT" : "POST"}
        redirectTo="/admin/services"
        payload={payload}
        deleteButton={id ? <DeleteButton apiPath={`/api/admin/services/${id}`} redirectTo="/admin/services" /> : undefined}
      />
    </form>
  );
}
