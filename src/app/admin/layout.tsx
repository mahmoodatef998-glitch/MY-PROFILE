import { getSession } from "@/lib/auth";
import { AdminLayoutContent } from "@/components/admin/AdminLayoutContent";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  const user = session
    ? { name: session.name, email: session.email }
    : null;

  return <AdminLayoutContent user={user}>{children}</AdminLayoutContent>;
}
