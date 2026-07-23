import { PageHeader } from "@/components/admin/PageHeader";
import { TechnologyForm } from "@/components/admin/forms/TechnologyForm";

export default function NewTechnologyPage() {
  return (
    <div>
      <PageHeader title="New Technology" />
      <TechnologyForm />
    </div>
  );
}
