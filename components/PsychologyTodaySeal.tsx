import { useEffect, useRef } from 'react';

// Psychology Today "Verified by Psychology Today" seal (badge 17, profile 1503149).
// This is Psychology Today's own embed code. Their script finds the
// a.sx-verified-seal link and fills it with the seal image.
// The script is added on every mount, so the seal also appears after
// client-side page changes (a script tag in the page would only run once).
// CSP: member.psychologytoday.com and www.psychologytoday.com are allowed in netlify.toml.
const PROFILE_URL = 'https://www.psychologytoday.com/profile/1503149';
const SEAL_ID = '1503149';
const SEAL_BADGE = '17';
const SEAL_CODE =
  'aHR0cHM6Ly93d3cucHN5Y2hvbG9neXRvZGF5LmNvbS9hcGkvdmVyaWZpZWQtc2VhbC9zZWFscy8xNy9wcm9maWxlLzE1MDMxNDk/Y2FsbGJhY2s9c3hjYWxsYmFjaw==';

export default function PsychologyTodaySeal() {
  const wrapper = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = wrapper.current;
    if (!host) return;
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://member.psychologytoday.com/verified-seal.js';
    script.async = true;
    script.dataset.badge = SEAL_BADGE;
    script.dataset.id = SEAL_ID;
    script.dataset.code = SEAL_CODE;
    host.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  return (
    <span ref={wrapper} className="inline-block">
      {/* Professional verification provided by Psychology Today */}
      <a
        href={PROFILE_URL}
        className="sx-verified-seal inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CBB26A]"
        target="_blank"
        rel="noopener"
        aria-label="Verified by Psychology Today: Joshua Jonassaint's profile"
      />
    </span>
  );
}
