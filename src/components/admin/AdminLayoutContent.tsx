"use client";

import { usePathname } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";

type AdminLayoutContentProps = {
  children: React.ReactNode;
  user: { name: string; email: string } | null;
};

export function AdminLayoutContent({ children, user }: AdminLayoutContentProps) {
  const pathname = usePathname();

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (!user) {
    return <>{children}</>;
  }

  return <AdminShell user={user}>{children}</AdminShell>;
}
