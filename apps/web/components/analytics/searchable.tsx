import Script from "next/script";

/**
 * Searchable Analytics — human visitors and AI-referred traffic (ChatGPT,
 * Perplexity, Claude…). Complements the server-side AI-crawler capture in
 * middleware.ts. ~5KB, no cookies.
 *
 * The site token is public (it ships in the page). Override per-environment
 * with NEXT_PUBLIC_SEARCHABLE_SCRIPT_TOKEN — set it to an empty string in dev
 * to keep local traffic out of production analytics.
 */
const TOKEN = process.env.NEXT_PUBLIC_SEARCHABLE_SCRIPT_TOKEN ?? "pst_cceeaf1d22df82bb4a5a008d";

export function SearchableAnalytics() {
  if (!TOKEN) return null;
  return (
    <>
      <Script id="searchable-init" strategy="afterInteractive">
        {`window.sa=window.sa||function(){(sa.q=sa.q||[]).push(arguments)}`}
      </Script>
      <Script
        id="searchable-loader"
        strategy="afterInteractive"
        src="https://tracker.searchableanalytics.com/s.js"
        data-domain="givoo.in"
        data-site-token={TOKEN}
      />
    </>
  );
}
