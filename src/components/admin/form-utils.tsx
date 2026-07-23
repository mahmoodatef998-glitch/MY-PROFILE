"use client";

import { FormField } from "@/components/admin/FormField";
import { MediaUploader } from "@/components/admin/MediaUploader";

type MediaUrlFieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  folder?: string;
  hint?: string;
};

export function MediaUrlField({
  label,
  name,
  value,
  onChange,
  folder = "general",
  hint,
}: MediaUrlFieldProps) {
  return (
    <div className="space-y-2">
      <FormField
        label={label}
        name={name}
        value={value}
        onChange={onChange}
        placeholder="/uploads/... or https://..."
        hint={hint}
      />
      <MediaUploader folder={folder} onUploaded={onChange} />
    </div>
  );
}

export function linesToArray(value: string): string[] {
  return value
    .split("\n")
    .map((v) => v.trim())
    .filter(Boolean);
}

export function arrayToLines(value: string[] | string | undefined): string {
  if (Array.isArray(value)) return value.join("\n");
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed.join("\n");
    } catch {
      return value;
    }
  }
  return "";
}
