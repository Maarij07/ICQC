'use client';

export default function ServiceExperienceBar() {
  const items = [
    { title: ['ISO Certification', 'Services'], years: '14+ Years' },
    { title: ['Third Party', 'Inspections', 'Services'], years: '10+ Years' },
    { title: ['Calibration', 'Services'], years: '6+ Years' },
    { title: ['ISO Lead Auditor', 'Trainings'], years: '5+ Years' },
  ];

  return (
    <section className="w-full" style={{ backgroundColor: '#051229' }}>
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
          {items.map((item, i) => (
            <div
              key={i}
              className={[
                'relative group py-8 sm:py-10 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-10',
                'transition-all duration-300 ease-out hover:-translate-y-1',
                // Mobile: border-bottom except last item
                'border-b border-white/10 sm:border-b-0',
                // Desktop: border-left except first item
                i !== 0 ? 'md:border-l border-white/10' : '',
                // Mobile: remove border-bottom from last item or if it's 2nd item in last row
                i === items.length - 1 || (items.length % 2 === 0 && i === items.length - 2) ? 'border-b-0' : '',
              ].join(' ')}
            >
              {/* subtle top bar grows on hover */}
              <span className="pointer-events-none absolute top-0 left-0 h-[1px] bg-white/20 w-0 group-hover:w-full transition-all duration-500" />
              {/* soft spotlight overlay on hover */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                style={{ background: 'radial-gradient(600px circle at 50% 0%, rgba(255,255,255,0.8), transparent 40%)' }}
              />

              <h3 className="text-white font-extrabold leading-tight text-xl sm:text-2xl md:text-3xl xl:text-[40px]">
                {item.title.map((line, idx) => (
                  <span key={idx} className="block">
                    {line}
                  </span>
                ))}
              </h3>
              <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 text-slate-300 text-base sm:text-lg md:text-xl transition-all duration-300 group-hover:text-slate-200 group-hover:translate-y-[-2px]">{item.years}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
