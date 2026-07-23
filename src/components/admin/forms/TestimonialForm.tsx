"use client";

import { useState } from "react";
import { FormField } from "@/components/admin/FormField";
import { TextAreaField } from "@/components/admin/TextAreaField";
import { ToggleField } from "@/components/admin/ToggleField";
import { FormActions } from "@/components/admin/FormActions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { MediaUrlField } from "@/components/admin/form-utils";

type TestimonialFormProps = {
  initial?: Record<string, unknown>;
  id?: string;
};

export function TestimonialForm({ initial, id }: TestimonialFormProps) {
  const [clientName, setClientName] = useState(String(initial?.clientName ?? ""));
  const [clientRole, setClientRole] = useState(String(initial?.clientRole ?? ""));
  const [company, setCompany] = useState(String(initial?.company ?? ""));
  const [companyLogo, setCompanyLogo] = useState(String(initial?.companyLogo ?? ""));
  const [clientPhoto, setClientPhoto] = useState(String(initial?.clientPhoto ?? ""));
  const [review, setReview] = useState(String(initial?.review ?? ""));
  const [rating, setRating] = useState(Number(initial?.rating ?? 5));
  const [published, setPublished] = useState(Boolean(initial?.published ?? true));
  const [order, setOrder] = useState(Number(initial?.order ?? 0));

  const payload = {
    clientName,
    clientRole,
    company,
    companyLogo,
    clientPhoto,
    review,
    rating,
    published,
    order,
  };

  return (
    <form className="space-y-8">
      <div className="glass rounded-2xl p-6 space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <FormField label="Client Name" name="clientName" value={clientName} onChange={setClientName} required />
          <FormField label="Client Role" name="clientRole" value={clientRole} onChange={setClientRole} />
          <FormField label="Company" name="company" value={company} onChange={setCompany} />
          <FormField label="Rating" name="rating" type="number" value={rating} onChange={(v) => setRating(Number(v))} />
          <FormField label="Order" name="order" type="number" value={order} onChange={(v) => setOrder(Number(v))} />
        </div>
        <MediaUrlField label="Company Logo" name="companyLogo" value={companyLogo} onChange={setCompanyLogo} folder="clients" />
        <MediaUrlField label="Client Photo" name="clientPhoto" value={clientPhoto} onChange={setClientPhoto} folder="avatars" />
        <TextAreaField label="Review" name="review" value={review} onChange={setReview} rows={5} required />
        <ToggleField label="Published" name="published" checked={published} onChange={setPublished} />
      </div>

      <FormActions
        apiPath={id ? `/api/admin/testimonials/${id}` : "/api/admin/testimonials"}
        method={id ? "PUT" : "POST"}
        redirectTo="/admin/testimonials"
        payload={payload}
        deleteButton={id ? <DeleteButton apiPath={`/api/admin/testimonials/${id}`} redirectTo="/admin/testimonials" /> : undefined}
      />
    </form>
  );
}
