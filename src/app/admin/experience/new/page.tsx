import { PageHeader } from "@/components/admin/PageHeader";
import { ExperienceForm } from "@/components/admin/forms/ExperienceForm";

export default function NewExperiencePage() {
  return (
    <div>
      <PageHeader title="New Experience" />
      <ExperienceForm />
    </div>
  );
}
