"use client";

import { useState } from "react";
import { FormField } from "@/components/admin/FormField";
import { ToggleField } from "@/components/admin/ToggleField";
import { FormActions } from "@/components/admin/FormActions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { MediaUrlField } from "@/components/admin/form-utils";

type ClientFormProps = {
  initial?: Record<string, unknown>;
  id?: string;
};

export function ClientForm({ initial, id }: ClientFormProps) {
  const [name, setName] = useState(String(initial?.name ?? ""));
  const [logo, setLogo] = useState(String(initial?.logo ?? ""));
  const [industry, setIndustry] = useState(String(initial?.industry ?? ""));
  const [website, setWebsite] = useState(String(initial?.website ?? ""));
  const [published, setPublished] = useState(Boolean(initial?.published ?? true));
  const [order, setOrder] = useState(Number(initial?.order ?? 0));

  const payload = { name, logo, industry, website, published, order };

  return (
    <form className="space-y-8">
      <div className="glass rounded-2xl p-6 space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <FormField label="Name" name="name" value={name} onChange={setName} required />
          <FormField label="Industry" name="industry" value={industry} onChange={setIndustry} />
          <FormField label="Website" name="website" value={website} onChange={setWebsite} />
          <FormField label="Order" name="order" type="number" value={order} onChange={(v) => setOrder(Number(v))} />
        </div>
        <MediaUrlField label="Logo" name="logo" value={logo} onChange={setLogo} folder="clients" />
        <ToggleField label="Published" name="published" checked={published} onChange={setPublished} />
      </div>

      <FormActions
        apiPath={id ? `/api/admin/clients/${id}` : "/api/admin/clients"}
        method={id ? "PUT" : "POST"}
        redirectTo="/admin/clients"
        payload={payload}
        deleteButton={id ? <DeleteButton apiPath={`/api/admin/clients/${id}`} redirectTo="/admin/clients" /> : undefined}
      />
    </form>
  );
}
