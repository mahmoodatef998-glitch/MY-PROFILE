import { PageHeader } from "@/components/admin/PageHeader";
import { SkillForm } from "@/components/admin/forms/SkillForm";

export default function NewSkillPage() {
  return (
    <div>
      <PageHeader title="New Skill" />
      <SkillForm />
    </div>
  );
}
