import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Yönetim paneli",
  robots: { index: false, follow: false }
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto min-h-dvh max-w-6xl px-5 py-6 md:px-8 md:py-8">{children}</div>;
}
