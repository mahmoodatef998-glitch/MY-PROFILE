import { PageHeader } from "@/components/admin/PageHeader";
import { BlogForm } from "@/components/admin/forms/BlogForm";

export default function NewBlogPage() {
  return (
    <div>
      <PageHeader title="New Blog Post" />
      <BlogForm />
    </div>
  );
}
