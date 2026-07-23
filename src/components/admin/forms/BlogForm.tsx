"use client";

import { useState } from "react";
import { FormField } from "@/components/admin/FormField";
import { TextAreaField } from "@/components/admin/TextAreaField";
import { ToggleField } from "@/components/admin/ToggleField";
import { FormActions } from "@/components/admin/FormActions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { arrayToLines, linesToArray, MediaUrlField } from "@/components/admin/form-utils";
import { slugify } from "@/lib/utils";

type BlogFormProps = {
  initial?: Record<string, unknown>;
  id?: string;
};

export function BlogForm({ initial, id }: BlogFormProps) {
  const [title, setTitle] = useState(String(initial?.title ?? ""));
  const [slug, setSlug] = useState(String(initial?.slug ?? ""));
  const [excerpt, setExcerpt] = useState(String(initial?.excerpt ?? ""));
  const [content, setContent] = useState(String(initial?.content ?? ""));
  const [coverImage, setCoverImage] = useState(String(initial?.coverImage ?? ""));
  const [category, setCategory] = useState(String(initial?.category ?? "Digital Transformation"));
  const [tags, setTags] = useState(arrayToLines(initial?.tags as string[]));
  const [published, setPublished] = useState(Boolean(initial?.published ?? true));
  const [publishedAt, setPublishedAt] = useState(
    initial?.publishedAt
      ? new Date(String(initial.publishedAt)).toISOString().slice(0, 16)
      : new Date().toISOString().slice(0, 16)
  );

  const payload = {
    title,
    slug: slug || slugify(title),
    excerpt,
    content,
    coverImage,
    category,
    tags: linesToArray(tags),
    published,
    publishedAt: new Date(publishedAt).toISOString(),
  };

  return (
    <form className="space-y-8">
      <div className="glass rounded-2xl p-6 space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <FormField label="Title" name="title" value={title} onChange={setTitle} required />
          <FormField label="Slug" name="slug" value={slug} onChange={setSlug} />
          <FormField label="Category" name="category" value={category} onChange={setCategory} />
          <FormField label="Published At" name="publishedAt" type="datetime-local" value={publishedAt} onChange={setPublishedAt} />
        </div>
        <MediaUrlField label="Cover Image" name="coverImage" value={coverImage} onChange={setCoverImage} folder="blog" />
        <TextAreaField label="Excerpt" name="excerpt" value={excerpt} onChange={setExcerpt} rows={2} />
        <TextAreaField label="Content" name="content" value={content} onChange={setContent} rows={12} />
        <TextAreaField label="Tags" name="tags" value={tags} onChange={setTags} rows={3} hint="One tag per line" />
        <ToggleField label="Published" name="published" checked={published} onChange={setPublished} />
      </div>

      <FormActions
        apiPath={id ? `/api/admin/blog/${id}` : "/api/admin/blog"}
        method={id ? "PUT" : "POST"}
        redirectTo="/admin/blog"
        payload={payload}
        deleteButton={id ? <DeleteButton apiPath={`/api/admin/blog/${id}`} redirectTo="/admin/blog" /> : undefined}
      />
    </form>
  );
}
