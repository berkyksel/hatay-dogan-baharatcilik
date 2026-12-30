"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Mağaza başlığı, alt bilgi gibi parçaları yönetim panelinde gizler. */
export function SiteOnly({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return pathname === "/admin" || pathname.startsWith("/admin/") ? null : children;
}
