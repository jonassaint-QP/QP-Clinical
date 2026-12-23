import { useEffect, useState } from 'react';

// Psychology Today "Verified by Psychology Today" seal (badge 17, profile 1503149).
// Psychology Today's own embed script (verified-seal.js) waits for DOMContentLoaded.
// React adds scripts after that event has fired, so the seal never drew.
// This asks the same Psychology Today address that their embed code points to, and draws the
// image it returns. If Psychology Today doesn't answer, a plain text link shows instead.
// CSP: www.psychologytoday.com is allowed in netlify.toml.
const PROFILE_URL = 'https://www.psychologytoday.com/profile/1503149';
const SEAL_URL =
  'https://www.psychologytoday.com/api/verified-seal/seals/17/profile/1503149?callback=sxcallback';

type SealResponse = {
  image?: { content?: string; dimensions?: { width?: string; height?: string } };
};
type SealWindow = Window & { sxcallback?: (data: SealResponse) => void };
type Seal = { src: string; width: number; height: number };

export default function PsychologyTodaySeal() {
  const [seal, setSeal] = useState<Seal | null>(null);

  useEffect(() => {
    const sealWindow = window as SealWindow;
    let active = true;
    sealWindow.sxcallback = (data) => {
      const content = data?.image?.content;
      if (!active || !content) return;
      setSeal({
        src: `data:image/svg+xml;base64,${content}`,
        width: Number(data.image?.dimensions?.width) || 186,
        height: Number(data.image?.dimensions?.height) || 60,
      });
    };
    const script = document.createElement('script');
    script.src = SEAL_URL;
    script.async = true;
    document.body.appendChild(script);
    return () => {
      active = false;
      script.remove();
    };
  }, []);

  return (
    <a
      href={PROFILE_URL}
      className="inline-block hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CBB26A]"
      target="_blank"
      rel="noopener"
      aria-label="Verified by Psychology Today: Joshua Jonassaint's profile"
    >
      {seal ? (
        <img src={seal.src} alt="Verified by Psychology Today" width={seal.width} height={seal.height} />
      ) : (
        'Psychology Today profile'
      )}
    </a>
  );
}
