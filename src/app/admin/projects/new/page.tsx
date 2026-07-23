import { PageHeader } from "@/components/admin/PageHeader";
import { ProjectForm } from "@/components/admin/forms/ProjectForm";

export default function NewProjectPage() {
  return (
    <div>
      <PageHeader title="New Project" description="Create a new portfolio project." />
      <ProjectForm />
    </div>
  );
}
