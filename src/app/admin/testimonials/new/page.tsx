import { PageHeader } from "@/components/admin/PageHeader";
import { TestimonialForm } from "@/components/admin/forms/TestimonialForm";

export default function NewTestimonialPage() {
  return (
    <div>
      <PageHeader title="New Testimonial" />
      <TestimonialForm />
    </div>
  );
}
