"use client";

import { useState } from "react";
import { FormField } from "@/components/admin/FormField";
import { ToggleField } from "@/components/admin/ToggleField";
import { FormActions } from "@/components/admin/FormActions";
import { DeleteButton } from "@/components/admin/DeleteButton";

type SkillFormProps = {
  initial?: Record<string, unknown>;
  id?: string;
};

export function SkillForm({ initial, id }: SkillFormProps) {
  const [name, setName] = useState(String(initial?.name ?? ""));
  const [category, setCategory] = useState(String(initial?.category ?? "General"));
  const [level, setLevel] = useState(Number(initial?.level ?? 90));
  const [published, setPublished] = useState(Boolean(initial?.published ?? true));
  const [order, setOrder] = useState(Number(initial?.order ?? 0));

  const payload = { name, category, level, published, order };

  return (
    <form className="space-y-8">
      <div className="glass rounded-2xl p-6 space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <FormField label="Name" name="name" value={name} onChange={setName} required />
          <FormField label="Category" name="category" value={category} onChange={setCategory} />
          <FormField label="Level (%)" name="level" type="number" value={level} onChange={(v) => setLevel(Number(v))} />
          <FormField label="Order" name="order" type="number" value={order} onChange={(v) => setOrder(Number(v))} />
        </div>
        <ToggleField label="Published" name="published" checked={published} onChange={setPublished} />
      </div>

      <FormActions
        apiPath={id ? `/api/admin/skills/${id}` : "/api/admin/skills"}
        method={id ? "PUT" : "POST"}
        redirectTo="/admin/skills"
        payload={payload}
        deleteButton={id ? <DeleteButton apiPath={`/api/admin/skills/${id}`} redirectTo="/admin/skills" /> : undefined}
      />
    </form>
  );
}
