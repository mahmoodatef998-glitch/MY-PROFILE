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
import { PROJECT_CATEGORIES } from "@/lib/constants";

type ProjectFormProps = {
  initial?: Record<string, unknown>;
  id?: string;
};

export function ProjectForm({ initial, id }: ProjectFormProps) {
  const [title, setTitle] = useState(String(initial?.title ?? ""));
  const [slug, setSlug] = useState(String(initial?.slug ?? ""));
  const [subtitle, setSubtitle] = useState(String(initial?.subtitle ?? ""));
  const [coverImage, setCoverImage] = useState(String(initial?.coverImage ?? ""));
  const [category, setCategory] = useState(String(initial?.category ?? "Website"));
  const [liveUrl, setLiveUrl] = useState(String(initial?.liveUrl ?? ""));
  const [industry, setIndustry] = useState(String(initial?.industry ?? ""));
  const [timeline, setTimeline] = useState(String(initial?.timeline ?? ""));
  const [problem, setProblem] = useState(String(initial?.problem ?? ""));
  const [solution, setSolution] = useState(String(initial?.solution ?? ""));
  const [description, setDescription] = useState(String(initial?.description ?? ""));
  const [features, setFeatures] = useState(arrayToLines(initial?.features as string[]));
  const [technologies, setTechnologies] = useState(
    arrayToLines(initial?.technologies as string[])
  );
  const [results, setResults] = useState(arrayToLines(initial?.results as string[]));
  const [gallery, setGallery] = useState(arrayToLines(initial?.gallery as string[]));
  const [videos, setVideos] = useState(arrayToLines(initial?.videos as string[]));
  const [pdfs, setPdfs] = useState(arrayToLines(initial?.pdfs as string[]));
  const [featured, setFeatured] = useState(Boolean(initial?.featured ?? false));
  const [published, setPublished] = useState(Boolean(initial?.published ?? true));
  const [order, setOrder] = useState(Number(initial?.order ?? 0));

  const payload = {
    title,
    slug: slug || slugify(title),
    subtitle,
    coverImage,
    category,
    liveUrl,
    industry,
    timeline,
    problem,
    solution,
    description,
    features: linesToArray(features),
    technologies: linesToArray(technologies),
    results: linesToArray(results),
    gallery: linesToArray(gallery),
    videos: linesToArray(videos),
    pdfs: linesToArray(pdfs),
    featured,
    published,
    order,
  };

  return (
    <form className="space-y-8">
      <div className="glass rounded-2xl p-6 space-y-5">
        <h2 className="text-lg font-semibold text-white">Basic Info</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <FormField label="Title" name="title" value={title} onChange={setTitle} required />
          <FormField
            label="Slug"
            name="slug"
            value={slug}
            onChange={setSlug}
            placeholder={slugify(title)}
          />
          <FormField label="Subtitle" name="subtitle" value={subtitle} onChange={setSubtitle} />
          <div className="space-y-2">
            <label htmlFor="category" className="block text-sm font-medium text-white/90">
              Category
            </label>
            <select
              id="category"
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0b1220] px-4 py-2.5 text-sm text-white outline-none transition focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
            >
              {PROJECT_CATEGORIES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <p className="text-xs text-muted">
              Used to filter the public /projects gallery (e.g. Website vs Marketing Campaign)
            </p>
          </div>
          <FormField label="Industry" name="industry" value={industry} onChange={setIndustry} />
          <FormField label="Timeline" name="timeline" value={timeline} onChange={setTimeline} />
          <FormField
            label="Live Site URL"
            name="liveUrl"
            value={liveUrl}
            onChange={setLiveUrl}
            placeholder="https://client-website.com"
            hint="Shown as a 'Visit live site' button on the project page"
          />
          <FormField label="Order" name="order" type="number" value={order} onChange={(v) => setOrder(Number(v))} />
        </div>
        <MediaUrlField
          label="Cover Image"
          name="coverImage"
          value={coverImage}
          onChange={setCoverImage}
          folder="projects"
        />
      </div>

      <div className="glass rounded-2xl p-6 space-y-5">
        <h2 className="text-lg font-semibold text-white">Content</h2>
        <TextAreaField label="Problem" name="problem" value={problem} onChange={setProblem} rows={3} />
        <TextAreaField label="Solution" name="solution" value={solution} onChange={setSolution} rows={3} />
        <TextAreaField label="Description" name="description" value={description} onChange={setDescription} rows={4} />
        <TextAreaField
          label="Features"
          name="features"
          value={features}
          onChange={setFeatures}
          rows={5}
          hint="One feature per line"
        />
        <TextAreaField
          label="Technologies"
          name="technologies"
          value={technologies}
          onChange={setTechnologies}
          rows={4}
          hint="One technology per line"
        />
        <TextAreaField
          label="Results"
          name="results"
          value={results}
          onChange={setResults}
          rows={4}
          hint="One result per line"
        />
        <TextAreaField
          label="Gallery URLs"
          name="gallery"
          value={gallery}
          onChange={setGallery}
          rows={4}
          hint="One URL per line"
        />
        <TextAreaField
          label="Videos"
          name="videos"
          value={videos}
          onChange={setVideos}
          rows={3}
          hint="One URL per line"
        />
        <TextAreaField
          label="PDFs"
          name="pdfs"
          value={pdfs}
          onChange={setPdfs}
          rows={3}
          hint="One URL per line"
        />
      </div>

      <div className="glass rounded-2xl p-6 space-y-5">
        <h2 className="text-lg font-semibold text-white">Publishing</h2>
        <ToggleField label="Featured" name="featured" checked={featured} onChange={setFeatured} />
        <ToggleField label="Published" name="published" checked={published} onChange={setPublished} />
      </div>

      <FormActions
        apiPath={id ? `/api/admin/projects/${id}` : "/api/admin/projects"}
        method={id ? "PUT" : "POST"}
        redirectTo="/admin/projects"
        payload={payload}
        deleteButton={
          id ? (
            <DeleteButton apiPath={`/api/admin/projects/${id}`} redirectTo="/admin/projects" />
          ) : undefined
        }
      />
    </form>
  );
}
