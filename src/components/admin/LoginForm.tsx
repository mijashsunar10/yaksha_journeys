"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { LuEye, LuEyeOff, LuLogIn } from "react-icons/lu";
import { btnPrimary, inputClass } from "@/components/admin/ui";

/** Demo login: any email/password goes straight to the dashboard. TODO(backend): real auth. */
export function LoginForm() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    router.push("/admin");
  };

  return (
    <form onSubmit={submit} className="mt-8 space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-slate-700">Email</span>
        <input type="email" required autoComplete="username" placeholder="admin@yakshajourneys.com" className={inputClass} />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-slate-700">Password</span>
        <span className="relative block">
          <input
            type={show ? "text" : "password"}
            required
            autoComplete="current-password"
            placeholder="••••••••"
            className={`${inputClass} pr-11`}
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 grid w-11 place-items-center text-slate-400 hover:text-slate-600"
          >
            {show ? <LuEyeOff /> : <LuEye />}
          </button>
        </span>
      </label>
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-slate-600">
          <input type="checkbox" className="h-4 w-4 accent-brand-purple" /> Remember me
        </label>
        <span className="text-slate-400">Forgot password?</span>
      </div>
      <button type="submit" disabled={loading} className={`${btnPrimary} w-full py-3`}>
        <LuLogIn /> {loading ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
