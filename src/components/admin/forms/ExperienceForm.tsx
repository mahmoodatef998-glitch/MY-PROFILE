"use client";

import { useState } from "react";
import { FormField } from "@/components/admin/FormField";
import { TextAreaField } from "@/components/admin/TextAreaField";
import { ToggleField } from "@/components/admin/ToggleField";
import { FormActions } from "@/components/admin/FormActions";
import { DeleteButton } from "@/components/admin/DeleteButton";

type ExperienceFormProps = {
  initial?: Record<string, unknown>;
  id?: string;
};

export function ExperienceForm({ initial, id }: ExperienceFormProps) {
  const [title, setTitle] = useState(String(initial?.title ?? ""));
  const [organization, setOrganization] = useState(String(initial?.organization ?? ""));
  const [description, setDescription] = useState(String(initial?.description ?? ""));
  const [startYear, setStartYear] = useState(String(initial?.startYear ?? ""));
  const [endYear, setEndYear] = useState(String(initial?.endYear ?? ""));
  const [type, setType] = useState(String(initial?.type ?? "experience"));
  const [published, setPublished] = useState(Boolean(initial?.published ?? true));
  const [order, setOrder] = useState(Number(initial?.order ?? 0));

  const payload = { title, organization, description, startYear, endYear, type, published, order };

  return (
    <form className="space-y-8">
      <div className="glass rounded-2xl p-6 space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <FormField label="Title" name="title" value={title} onChange={setTitle} required />
          <FormField label="Organization" name="organization" value={organization} onChange={setOrganization} />
          <FormField label="Start Year" name="startYear" value={startYear} onChange={setStartYear} />
          <FormField label="End Year" name="endYear" value={endYear} onChange={setEndYear} />
          <FormField label="Type" name="type" value={type} onChange={setType} hint="experience or education" />
          <FormField label="Order" name="order" type="number" value={order} onChange={(v) => setOrder(Number(v))} />
        </div>
        <TextAreaField label="Description" name="description" value={description} onChange={setDescription} rows={4} />
        <ToggleField label="Published" name="published" checked={published} onChange={setPublished} />
      </div>

      <FormActions
        apiPath={id ? `/api/admin/experience/${id}` : "/api/admin/experience"}
        method={id ? "PUT" : "POST"}
        redirectTo="/admin/experience"
        payload={payload}
        deleteButton={id ? <DeleteButton apiPath={`/api/admin/experience/${id}`} redirectTo="/admin/experience" /> : undefined}
      />
    </form>
  );
}
