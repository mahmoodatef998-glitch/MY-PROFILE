import { PageHeader } from "@/components/admin/PageHeader";
import { CaseStudyForm } from "@/components/admin/forms/CaseStudyForm";

export default function NewCaseStudyPage() {
  return (
    <div>
      <PageHeader title="New Case Study" />
      <CaseStudyForm />
    </div>
  );
}
