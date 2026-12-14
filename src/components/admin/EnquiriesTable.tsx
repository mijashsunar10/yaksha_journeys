"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { LuCheck, LuMail, LuSave, LuSearch, LuTrash2, LuX } from "react-icons/lu";
import { EmptyState, StatusBadge, TableWrap, btnDanger, btnPrimary, btnSecondary, inputClass, td, th } from "@/components/admin/ui";
import { enquiryStatusLabels, formatDate, type EnquiryStatus } from "@/data/admin";

export type AdminEnquiry = {
  id: string;
  code: string;
  name: string;
  email: string;
  phone?: string;
  country: string;
  interests: string[];
  trip?: string;
  dates?: string;
  travellers?: number;
  message?: string;
  notes: string;
  source: string;
  status: EnquiryStatus;
  createdAt: string;
};

const statuses = Object.keys(enquiryStatusLabels) as EnquiryStatus[];

export function EnquiriesTable({ initial }: { initial: AdminEnquiry[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState<"all" | EnquiryStatus>("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [savingNotes, setSavingNotes] = useState(false);
  const [notesSaved, setNotesSaved] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (e) =>
        (filter === "all" || e.status === filter) &&
        (!q || [e.name, e.email, e.country, e.trip ?? "", e.code].some((v) => v.toLowerCase().includes(q))),
    );
  }, [items, filter, query]);

  const open = items.find((e) => e.id === openId);

  const openDrawer = (enquiry: AdminEnquiry) => {
    setOpenId(enquiry.id);
    setNotesDraft(enquiry.notes);
    setNotesSaved(false);
  };

  const updateStatus = async (id: string, status: EnquiryStatus) => {
    const prev = items;
    setItems((list) => list.map((e) => (e.id === id ? { ...e, status } : e)));
    setBusyId(id);

    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Failed");
      router.refresh();
    } catch {
      setItems(prev);
      alert("Could not update status. Please try again.");
    } finally {
      setBusyId(null);
    }
  };

  const saveNotes = async (id: string) => {
    setSavingNotes(true);
    setNotesSaved(false);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes: notesDraft }),
      });
      if (!res.ok) throw new Error("Failed");
      setItems((list) => list.map((e) => (e.id === id ? { ...e, notes: notesDraft } : e)));
      setNotesSaved(true);
      setTimeout(() => setNotesSaved(false), 2500);
    } catch {
      alert("Could not save notes. Please try again.");
    } finally {
      setSavingNotes(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this enquiry permanently?")) return;
    const prev = items;
    setItems((list) => list.filter((e) => e.id !== id));
    setOpenId(null);

    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      router.refresh();
    } catch {
      setItems(prev);
      alert("Could not delete enquiry. Please try again.");
    }
  };

  return (
    <>
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["all", ...statuses] as const).map((s) => {
            const count = s === "all" ? items.length : items.filter((e) => e.status === s).length;
            return (
              <button
                key={s}
                type="button"
                onClick={() => setFilter(s)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
                  filter === s ? "bg-brand-purple text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-brand-purple"
                }`}
              >
                {s === "all" ? "All" : enquiryStatusLabels[s]} <span className="opacity-60">{count}</span>
              </button>
            );
          })}
        </div>
        <label className="relative block lg:w-72">
          <LuSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, email, trip…" className={`${inputClass} pl-10`} />
        </label>
      </div>

      <TableWrap>
        <thead>
          <tr>
            <th className={th}>Name</th>
            <th className={th}>Trip / interest</th>
            <th className={th}>Pax</th>
            <th className={th}>Source</th>
            <th className={th}>Received</th>
            <th className={th}>Status</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((e) => (
            <tr key={e.id} onClick={() => openDrawer(e)} className="cursor-pointer transition hover:bg-brand-mist/60">
              <td className={td}>
                <p className="font-semibold text-slate-800">{e.name}</p>
                <p className="text-xs text-slate-500">
                  {e.code} · {e.email} · {e.country}
                </p>
              </td>
              <td className={td}>{e.trip ?? e.interests.join(", ")}</td>
              <td className={td}>{e.travellers ?? "–"}</td>
              <td className={td}>{e.source}</td>
              <td className={td}>{formatDate(e.createdAt)}</td>
              <td className={td}>
                <StatusBadge status={e.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      {shown.length === 0 && <EmptyState text="No enquiries match your filters." />}

      {/* Detail drawer */}
      {open && (
        <div className="fixed inset-0 z-50">
          <button type="button" aria-label="Close" className="absolute inset-0 bg-black/40" onClick={() => setOpenId(null)} />
          <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto bg-white shadow-2xl">
            <header className="flex items-start justify-between border-b border-slate-100 p-5">
              <div>
                <p className="text-xs font-semibold text-slate-400">{open.code}</p>
                <h2 className="text-lg font-bold text-slate-900">{open.name}</h2>
                <p className="text-sm text-slate-500">Received {formatDate(open.createdAt)} via {open.source}</p>
              </div>
              <button type="button" onClick={() => setOpenId(null)} aria-label="Close" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
                <LuX />
              </button>
            </header>

            <div className="flex-1 space-y-5 p-5">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-700">Status</span>
                <select
                  value={open.status}
                  disabled={busyId === open.id}
                  onChange={(e) => updateStatus(open.id, e.target.value as EnquiryStatus)}
                  className={inputClass}
                >
                  {statuses.map((s) => (
                    <option key={s} value={s}>
                      {enquiryStatusLabels[s]}
                    </option>
                  ))}
                </select>
              </label>

              <dl className="grid grid-cols-2 gap-4 rounded-2xl bg-slate-50 p-4 text-sm">
                {[
                  ["Email", open.email],
                  ["Phone", open.phone ?? "–"],
                  ["Country", open.country],
                  ["Travellers", open.travellers ?? "–"],
                  ["Trip", open.trip ?? "–"],
                  ["Dates", open.dates ?? "–"],
                ].map(([k, v]) => (
                  <div key={k} className={k === "Email" || k === "Trip" ? "col-span-2" : ""}>
                    <dt className="text-xs font-medium text-slate-400">{k}</dt>
                    <dd className="mt-0.5 break-words font-medium text-slate-800">{v}</dd>
                  </div>
                ))}
              </dl>

              <div>
                <p className="mb-2 text-sm font-medium text-slate-700">Interested in</p>
                <div className="flex flex-wrap gap-2">
                  {open.interests.map((i) => (
                    <span key={i} className="rounded-full bg-brand-mist px-3 py-1 text-xs font-semibold text-brand-purple">
                      {i}
                    </span>
                  ))}
                </div>
              </div>

              {open.message && (
                <div>
                  <p className="mb-2 text-sm font-medium text-slate-700">Message</p>
                  <p className="whitespace-pre-line rounded-2xl border border-slate-100 p-4 text-sm leading-relaxed text-slate-600">
                    {open.message}
                  </p>
                </div>
              )}

              <div>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-slate-700">Internal notes</span>
                  <textarea
                    rows={3}
                    value={notesDraft}
                    onChange={(e) => {
                      setNotesDraft(e.target.value);
                      setNotesSaved(false);
                    }}
                    placeholder="Only visible to your team…"
                    className={`${inputClass} resize-none`}
                  />
                </label>
                <div className="mt-2 flex items-center gap-3">
                  <button
                    type="button"
                    disabled={savingNotes}
                    onClick={() => saveNotes(open.id)}
                    className={`${btnPrimary} py-2 text-xs`}
                  >
                    <LuSave /> {savingNotes ? "Saving…" : "Save notes"}
                  </button>
                  {notesSaved && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                      <LuCheck /> Saved
                    </span>
                  )}
                </div>
              </div>
            </div>

            <footer className="grid grid-cols-2 gap-2 border-t border-slate-100 p-5">
              <a href={`mailto:${open.email}?subject=${encodeURIComponent(`Your Yaksha Journeys enquiry (${open.code})`)}`} className={btnSecondary}>
                <LuMail /> Email
              </a>
              {open.phone ? (
                <a
                  href={`https://wa.me/${open.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <FaWhatsapp /> WhatsApp
                </a>
              ) : (
                <span />
              )}
              <button type="button" onClick={() => remove(open.id)} className={`${btnDanger} col-span-2`}>
                <LuTrash2 /> Delete enquiry
              </button>
            </footer>
          </aside>
        </div>
      )}
    </>
  );
}
