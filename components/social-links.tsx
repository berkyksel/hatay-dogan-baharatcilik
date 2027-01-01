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

/** Sosyal medya ikonları; hesaplar `lib/contact.ts` içinden okunur. `compact`: üst şeritteki küçük, çerçevesiz hâli. */
export function SocialLinks({ compact = false }: { compact?: boolean }) {
  const accounts = socialAccounts.filter((account) => account.url && icons[account.name]);
  if (accounts.length === 0) return null;

  return (
    <ul className={compact ? "col-start-3 flex justify-self-end" : "mt-6 flex gap-3"}>
      {accounts.map((account) => (
        <li key={account.name}>
          <a
            href={account.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={account.name}
            title={account.name}
            className={`flex items-center justify-center transition ${
              compact ? "h-8 w-8 hover:text-white/70" : "h-11 w-11 rounded-full border border-white/15 text-white/75 hover:border-clay hover:bg-clay hover:text-white"
            }`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className={compact ? "h-4 w-4" : "h-5 w-5"} fill="none" stroke="currentColor" strokeWidth="2">
              {icons[account.name]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
