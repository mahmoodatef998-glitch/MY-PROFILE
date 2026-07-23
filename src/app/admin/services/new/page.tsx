import { PageHeader } from "@/components/admin/PageHeader";
import { ServiceForm } from "@/components/admin/forms/ServiceForm";

export default function NewServicePage() {
  return (
    <div>
      <PageHeader title="New Service" />
      <ServiceForm />
    </div>
  );
}
