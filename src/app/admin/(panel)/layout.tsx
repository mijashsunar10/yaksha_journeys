import { Suspense, type ReactNode } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdminSession } from "@/lib/auth";

async function AuthenticatedAdminShell({ children }: { children: ReactNode }) {
  const admin = await requireAdminSession();
  return <AdminShell admin={admin}>{children}</AdminShell>;
}

export default function AdminPanelLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-screen place-items-center bg-slate-50 text-sm text-slate-500">
          Loading dashboard…
        </div>
      }
    >
      <AuthenticatedAdminShell>{children}</AuthenticatedAdminShell>
    </Suspense>
  );
}
