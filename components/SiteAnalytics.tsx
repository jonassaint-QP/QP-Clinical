import Script from 'next/script';

// Cloudflare Web Analytics: free, cookieless, no personal data and no fingerprinting.
// It counts page views and records which site sent the visitor (Google, Psychology Today,
// Instagram and so on). Nothing loads until the site token is set in Netlify as
// NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN (Cloudflare dashboard > Web Analytics > queerpathways.org).
const token = process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN;

export default function SiteAnalytics() {
  if (!token) return null;
  return (
    <Script
      id="cf-web-analytics"
      strategy="afterInteractive"
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token })}
    />
  );
}
