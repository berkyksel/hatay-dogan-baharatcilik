import type { ReactNode } from "react";
import { socialAccounts } from "@/lib/contact";

const icons: Record<string, ReactNode> = {
  Facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" fill="currentColor" stroke="none" />,
  Instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" stroke="none" />
    </>
  )
};

/** Alt bilgideki sosyal medya ikonları; hesaplar `lib/contact.ts` içinden okunur. */
export function SocialLinks() {
  const accounts = socialAccounts.filter((account) => account.url && icons[account.name]);
  if (accounts.length === 0) return null;

  return (
    <ul className="mt-6 flex gap-3">
      {accounts.map((account) => (
        <li key={account.name}>
          <a
            href={account.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={account.name}
            title={account.name}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/75 transition hover:border-clay hover:bg-clay hover:text-white"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              {icons[account.name]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
