import { PageHeader } from "@/components/admin/PageHeader";
import { ClientForm } from "@/components/admin/forms/ClientForm";

export default function NewClientPage() {
  return (
    <div>
      <PageHeader title="New Client" />
      <ClientForm />
    </div>
  );
}
