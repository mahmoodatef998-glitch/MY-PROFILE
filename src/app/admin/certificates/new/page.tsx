import { PageHeader } from "@/components/admin/PageHeader";
import { CertificateForm } from "@/components/admin/forms/CertificateForm";

export default function NewCertificatePage() {
  return (
    <div>
      <PageHeader title="New Certificate" />
      <CertificateForm />
    </div>
  );
}
