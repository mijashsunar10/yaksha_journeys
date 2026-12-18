"use client";

import { createContext, useContext, type ReactNode } from "react";
import { site as siteDefaults, type SiteInfo } from "@/lib/site";

const SiteContext = createContext<SiteInfo>(siteDefaults);

export function SiteProvider({ value, children }: { value: SiteInfo; children: ReactNode }) {
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

/** Company contact details (Admin → Settings) for client components. */
export function useSite() {
  return useContext(SiteContext);
}
