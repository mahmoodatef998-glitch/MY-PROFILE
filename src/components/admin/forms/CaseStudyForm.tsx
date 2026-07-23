"use client";

import { useState } from "react";
import { FormField } from "@/components/admin/FormField";
import { TextAreaField } from "@/components/admin/TextAreaField";
import { ToggleField } from "@/components/admin/ToggleField";
import { FormActions } from "@/components/admin/FormActions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import {
  arrayToLines,
  linesToArray,
  MediaUrlField,
} from "@/components/admin/form-utils";
import { slugify } from "@/lib/utils";

type CaseStudyFormProps = {
  initial?: Record<string, unknown>;
  id?: string;
};

export function CaseStudyForm({ initial, id }: CaseStudyFormProps) {
  const [title, setTitle] = useState(String(initial?.title ?? ""));
  const [slug, setSlug] = useState(String(initial?.slug ?? ""));
  const [clientName, setClientName] = useState(String(initial?.clientName ?? ""));
  const [industry, setIndustry] = useState(String(initial?.industry ?? ""));
  const [coverImage, setCoverImage] = useState(String(initial?.coverImage ?? ""));
  const [clientProblem, setClientProblem] = useState(String(initial?.clientProblem ?? ""));
  const [businessAnalysis, setBusinessAnalysis] = useState(String(initial?.businessAnalysis ?? ""));
  const [solution, setSolution] = useState(String(initial?.solution ?? ""));
  const [implementation, setImplementation] = useState(String(initial?.implementation ?? ""));
  const [businessImpact, setBusinessImpact] = useState(String(initial?.businessImpact ?? ""));
  const [results, setResults] = useState(arrayToLines(initial?.results as string[]));
  const [screenshots, setScreenshots] = useState(arrayToLines(initial?.screenshots as string[]));
  const [featured, setFeatured] = useState(Boolean(initial?.featured ?? false));
  const [published, setPublished] = useState(Boolean(initial?.published ?? true));
  const [order, setOrder] = useState(Number(initial?.order ?? 0));

  const payload = {
    title,
    slug: slug || slugify(title),
    clientName,
    industry,
    coverImage,
    clientProblem,
    businessAnalysis,
    solution,
    implementation,
    businessImpact,
    results: linesToArray(results),
    screenshots: linesToArray(screenshots),
    featured,
    published,
    order,
  };

  return (
    <form className="space-y-8">
      <div className="glass rounded-2xl p-6 space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <FormField label="Title" name="title" value={title} onChange={setTitle} required />
          <FormField label="Slug" name="slug" value={slug} onChange={setSlug} />
          <FormField label="Client Name" name="clientName" value={clientName} onChange={setClientName} />
          <FormField label="Industry" name="industry" value={industry} onChange={setIndustry} />
          <FormField label="Order" name="order" type="number" value={order} onChange={(v) => setOrder(Number(v))} />
        </div>
        <MediaUrlField label="Cover Image" name="coverImage" value={coverImage} onChange={setCoverImage} folder="case-studies" />
      </div>

      <div className="glass rounded-2xl p-6 space-y-5">
        <TextAreaField label="Client Problem" name="clientProblem" value={clientProblem} onChange={setClientProblem} rows={3} />
        <TextAreaField label="Business Analysis" name="businessAnalysis" value={businessAnalysis} onChange={setBusinessAnalysis} rows={3} />
        <TextAreaField label="Solution" name="solution" value={solution} onChange={setSolution} rows={3} />
        <TextAreaField label="Implementation" name="implementation" value={implementation} onChange={setImplementation} rows={3} />
        <TextAreaField label="Business Impact" name="businessImpact" value={businessImpact} onChange={setBusinessImpact} rows={3} />
        <TextAreaField label="Results" name="results" value={results} onChange={setResults} rows={4} hint="One per line" />
        <TextAreaField label="Screenshots" name="screenshots" value={screenshots} onChange={setScreenshots} rows={4} hint="One URL per line" />
      </div>

      <div className="glass rounded-2xl p-6 space-y-5">
        <ToggleField label="Featured" name="featured" checked={featured} onChange={setFeatured} />
        <ToggleField label="Published" name="published" checked={published} onChange={setPublished} />
      </div>

      <FormActions
        apiPath={id ? `/api/admin/case-studies/${id}` : "/api/admin/case-studies"}
        method={id ? "PUT" : "POST"}
        redirectTo="/admin/case-studies"
        payload={payload}
        deleteButton={id ? <DeleteButton apiPath={`/api/admin/case-studies/${id}`} redirectTo="/admin/case-studies" /> : undefined}
      />
    </form>
  );
}
