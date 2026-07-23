"use client";

import { useState } from "react";
import { FormField } from "@/components/admin/FormField";
import { ToggleField } from "@/components/admin/ToggleField";
import { FormActions } from "@/components/admin/FormActions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { MediaUrlField } from "@/components/admin/form-utils";

type CertificateFormProps = {
  initial?: Record<string, unknown>;
  id?: string;
};

export function CertificateForm({ initial, id }: CertificateFormProps) {
  const [title, setTitle] = useState(String(initial?.title ?? ""));
  const [issuer, setIssuer] = useState(String(initial?.issuer ?? ""));
  const [year, setYear] = useState(String(initial?.year ?? ""));
  const [image, setImage] = useState(String(initial?.image ?? ""));
  const [fileUrl, setFileUrl] = useState(String(initial?.fileUrl ?? ""));
  const [published, setPublished] = useState(Boolean(initial?.published ?? true));
  const [order, setOrder] = useState(Number(initial?.order ?? 0));

  const payload = { title, issuer, year, image, fileUrl, published, order };

  return (
    <form className="space-y-8">
      <div className="glass rounded-2xl p-6 space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <FormField label="Title" name="title" value={title} onChange={setTitle} required />
          <FormField label="Issuer" name="issuer" value={issuer} onChange={setIssuer} />
          <FormField label="Year" name="year" value={year} onChange={setYear} />
          <FormField label="Order" name="order" type="number" value={order} onChange={(v) => setOrder(Number(v))} />
        </div>
        <MediaUrlField label="Image" name="image" value={image} onChange={setImage} folder="certificates" />
        <MediaUrlField label="File URL" name="fileUrl" value={fileUrl} onChange={setFileUrl} folder="certificates" />
        <ToggleField label="Published" name="published" checked={published} onChange={setPublished} />
      </div>

      <FormActions
        apiPath={id ? `/api/admin/certificates/${id}` : "/api/admin/certificates"}
        method={id ? "PUT" : "POST"}
        redirectTo="/admin/certificates"
        payload={payload}
        deleteButton={id ? <DeleteButton apiPath={`/api/admin/certificates/${id}`} redirectTo="/admin/certificates" /> : undefined}
      />
    </form>
  );
}
