'use client';

const BG = '#051229';

type Item = {
  title: string;
  desc: string;
  icon: 'cert' | 'inspect' | 'calibrate' | 'train' | 'shipment';
  featured?: boolean;
};

const items: Item[] = [
  {
    title: 'Certification',
    desc:
      'ISO management systems audits and certifications for internationally recognized compliance.',
    icon: 'cert',
  },
  {
    title: 'Inspection',
    desc:
      'Independent third‑party inspections to assure safety, reliability and standards compliance.',
    icon: 'inspect',
  },
  {
    title: 'Calibration',
    desc:
      'Accurate, traceable calibration services — in‑house and on‑site for critical instruments.',
    icon: 'calibrate',
    featured: true,
  },
  {
    title: 'Trainings',
    desc:
      'CQI‑IRCA approved auditor trainings and practitioner programs for professionals.',
    icon: 'train',
  },
  {
    title: 'Pre‑Shipment',
    desc:
      'Comprehensive quality checks and documentation prior to shipment and dispatch.',
    icon: 'shipment',
  },
];

function Icon({ name, className }: { name: Item['icon']; className?: string }) {
  switch (name) {
    case 'cert':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="8" r="4" />
          <path d="M8 14l-2 6 4-2 4 2-2-6" />
        </svg>
      );
    case 'inspect':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="10" cy="10" r="5" />
          <path d="M21 21l-5.5-5.5" />
        </svg>
      );
    case 'calibrate':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 7h10M4 12h16M4 17h8" />
          <circle cx="12" cy="7" r="2" />
          <circle cx="8" cy="17" r="2" />
          <circle cx="18" cy="12" r="2" />
        </svg>
      );
    case 'train':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 10l9-5 9 5-9 5-9-5z" />
          <path d="M7 12v5l5-3 5 3v-5" />
        </svg>
      );
    case 'shipment':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 9l9-5 9 5-9 5-9-5z" />
          <path d="M3 9v6l9 5 9-5V9" />
          <path d="M12 14V8" />
        </svg>
      );
    default:
      return null;
  }
}

export default function OurServicesSection() {
  return (
    <section className="relative w-full py-16 md:py-24 overflow-hidden" style={{ backgroundColor: BG }}>
      {/* Watermark ISO graphic bottom-right */}
      <div className="pointer-events-none absolute -bottom-10 -right-10 opacity-10 select-none" aria-hidden>
        <svg width="520" height="520" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="95" stroke="white" strokeWidth="2" />
          <circle cx="100" cy="100" r="75" stroke="white" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="55" stroke="white" strokeWidth="1.2" />
          <text x="100" y="106" textAnchor="middle" fontSize="28" fontWeight="700" fill="white">ISO</text>
          <path d="M5 100h190M100 5v190" stroke="white" strokeOpacity="0.3" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Three-column layout to match reference */}
        <div className="grid lg:grid-cols-3 gap-10 items-start">
          {/* Column 1: heading + one card */}
          <div className="space-y-8">
            <h3 className="text-white text-3xl md:text-4xl font-extrabold leading-tight">
              Unmatched Services <br/>Unmatched <br/>Excellence
            </h3>
            {/* Single card in first column (Certification) */}
            <div className="rounded-xl border border-white/25 bg-white/0 hover:bg-white/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1">
              <div className="p-6">
                <div className="flex items-center gap-3 text-white/80 mb-4">
                  <Icon name={items[0].icon} className="w-6 h-6" />
                  <div className="text-xs font-bold tracking-wider uppercase">{items[0].title}</div>
                </div>
                <p className="text-white/70 text-sm leading-relaxed">{items[0].desc}</p>
              </div>
            </div>
          </div>

          {/* Column 2: two stacked cards (Calibration top, Inspection bottom) */}
          <div className="space-y-8">
            {[items[2], items[1]].map((it) => (
              <div
                key={it.title}
                className={[
                  'rounded-xl border backdrop-blur-sm transition-all duration-300 hover:-translate-y-1',
                  it.featured ? 'border-white/60 bg-white/5' : 'border-white/25 bg-white/0 hover:bg-white/5',
                ].join(' ')}
              >
                <div className="p-6">
                  <div className="flex items-center gap-3 text-white/80 mb-4">
                    <Icon name={it.icon} className="w-6 h-6" />
                    <div className="text-xs font-bold tracking-wider uppercase">{it.title}</div>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">{it.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Column 3: two stacked cards (Trainings top, Pre‑Shipment bottom) */}
          <div className="space-y-8">
            {[items[3], items[4]].map((it) => (
              <div
                key={it.title}
                className={[
                  'rounded-xl border backdrop-blur-sm transition-all duration-300 hover:-translate-y-1',
                  it.featured ? 'border-white/60 bg-white/5' : 'border-white/25 bg-white/0 hover:bg-white/5',
                ].join(' ')}
              >
                <div className="p-6">
                  <div className="flex items-center gap-3 text-white/80 mb-4">
                    <Icon name={it.icon} className="w-6 h-6" />
                    <div className="text-xs font-bold tracking-wider uppercase">{it.title}</div>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">{it.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
