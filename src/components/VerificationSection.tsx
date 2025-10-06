'use client';

import colorPalette from '../../colors.json';

const colors = colorPalette as { [key: string]: string };

export default function VerificationSection() {
  const primary = colors.hero_bg || '#2563eb';
  const steps = [
    {
      title: 'Go To Verification Page',
      desc: 'Open the secure ICQC verification portal.',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M3 12h18M3 17h18" />
        </svg>
      ),
    },
    {
      title: 'Enter Certificate Serial Number',
      desc: 'Provide your certificate ID (e.g., ICQC-2024-000123).',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M3 12h12M3 17h8" />
        </svg>
      ),
    },
    {
      title: 'See Results',
      desc: 'Instantly view authenticity and status details.',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="relative w-full bg-white py-16 md:py-24">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text/steps */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Certificate Verification</h2>
            <p className="text-slate-600 mb-8 text-sm sm:text-base">
              Verify the authenticity of an ICQC certificate in seconds through our secure, globally trusted portal.
            </p>

            <ol className="space-y-5">
              {steps.map((s, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div
                    className="flex-none w-9 h-9 rounded-full border flex items-center justify-center"
                    style={{ borderColor: primary, color: primary }}
                  >
                    {s.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">{s.title}</div>
                    <div className="text-sm text-slate-600">{s.desc}</div>
                  </div>
                </li>
              ))}
            </ol>

            <a
              href="/verification"
              className="mt-8 inline-flex items-center px-6 py-3 rounded-xl text-white font-semibold shadow-lg transition-transform hover:scale-[1.02]"
              style={{ backgroundColor: primary }}
            >
              Verify Now
              <svg className="ml-2 w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Illustration - Hidden on mobile */}
          <div className="relative hidden lg:block">
            <div className="absolute -top-8 -left-8 w-40 h-40 rounded-full" style={{ backgroundColor: primary, opacity: 0.08 }} />
            <div className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full" style={{ backgroundColor: primary, opacity: 0.06 }} />

            <div className="relative mx-auto w-full max-w-md rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
              {/* header */}
              <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                </div>
                <div className="text-xs font-semibold tracking-wider text-slate-500">ICQC Portal</div>
              </div>

              <div className="p-6 bg-white">
                {/* card */}
                <div className="rounded-xl border border-slate-200 p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: primary, color: '#fff' }}>
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6-4a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">Certificate</div>
                      <div className="text-xs text-slate-500">ICQC-2024-000123</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {Array.from({ length: 9 }).map((_, i) => (
                      <div key={i} className="aspect-square rounded bg-slate-100" />
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-xs text-slate-500">Scan QR or enter ID</div>
                    <span className="text-xs font-semibold" style={{ color: primary }}>Verified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
