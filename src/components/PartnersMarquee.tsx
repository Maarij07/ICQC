'use client';

import Image from 'next/image';

const logos: { src: string; alt: string }[] = [
  { src: 'https://dummyimage.com/160x60/0b1a33/ffffff&text=LOGO+1', alt: 'Partner 1' },
  { src: 'https://dummyimage.com/160x60/0e223f/ffffff&text=LOGO+2', alt: 'Partner 2' },
  { src: 'https://dummyimage.com/160x60/112a4b/ffffff&text=LOGO+3', alt: 'Partner 3' },
  { src: 'https://dummyimage.com/160x60/153157/ffffff&text=LOGO+4', alt: 'Partner 4' },
  { src: 'https://dummyimage.com/160x60/183963/ffffff&text=LOGO+5', alt: 'Partner 5' },
  { src: 'https://dummyimage.com/160x60/1b416f/ffffff&text=LOGO+6', alt: 'Partner 6' },
  { src: 'https://dummyimage.com/160x60/1e497b/ffffff&text=LOGO+7', alt: 'Partner 7' },
  { src: 'https://dummyimage.com/160x60/215187/ffffff&text=LOGO+8', alt: 'Partner 8' },
];

export default function PartnersMarquee() {
  const row = [...logos, ...logos];
  return (
    <section className="relative w-full bg-white py-14 md:py-20 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-center text-2xl md:text-3xl font-extrabold mb-8 text-slate-900">Our Trusted Partners</h3>

        <div className="marquee relative overflow-hidden rounded-xl border border-gray-200/60">
          {/* Fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10" style={{background: 'linear-gradient(to right, rgba(255,255,255,1), rgba(255,255,255,0))'}} />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10" style={{background: 'linear-gradient(to left, rgba(255,255,255,1), rgba(255,255,255,0))'}} />

          <div className="marquee-track flex items-center gap-12 py-6">
            {row.map((l, idx) => (
              <Image key={idx} src={l.src} alt={l.alt} width={160} height={60} className="h-10 md:h-12 w-auto opacity-80 hover:opacity-100 transition-opacity" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
