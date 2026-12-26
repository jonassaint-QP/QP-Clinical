import Link from 'next/link';

// One line that names who the practice is for. Shared by the Services, men's therapy, kink
// and insurance pages so the wording stays the same everywhere.
export function DoubleOutsiderNote({ className = '' }: { className?: string }) {
  return (
    <p className={`text-base leading-relaxed text-[#CCDEE0] ${className}`}>
      Queer and neurodivergent? We call that being a{' '}
      <Link href="/double-outsider" className="font-semibold text-[#D3B127] hover:underline">
        Double Outsider
      </Link>
      , and it&apos;s who this practice was built for.
    </p>
  );
}
