import type { ReactNode } from "react";
import { AdminShell } from "@/components/admin/AdminShell";

// TODO(backend): check the session here and redirect to /admin/login when signed out.
export default function AdminPanelLayout({ children }: { children: ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
