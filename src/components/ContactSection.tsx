'use client';

import colorPalette from '../../colors.json';

const colors = colorPalette as { [key: string]: string };
const BG = '#051229';

export default function ContactSection() {
  const primary = colors.hero_bg || '#2563eb';

  return (
    <section className="relative w-full py-16 md:py-24 overflow-hidden" style={{ backgroundColor: BG }}>
      {/* watermark / shapes */}
      <div className="pointer-events-none absolute -bottom-16 -right-16 opacity-10 select-none" aria-hidden>
        <svg width="520" height="520" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="95" stroke="white" strokeWidth="2" />
          <circle cx="100" cy="100" r="75" stroke="white" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="55" stroke="white" strokeWidth="1.2" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left content */}
          <div>
            <h2 className="text-white text-3xl md:text-4xl font-extrabold leading-tight mb-4">Get in touch</h2>
            <p className="text-white/70 mb-8 max-w-lg">
              Have a question about certification, inspection, or calibration? Our team is here to help. Reach out and we’ll respond promptly.
            </p>

            <div className="space-y-5">
              <a href="tel:+923306963582" className="flex items-center gap-3 text-white/90 hover:text-white">
                <span className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: primary }}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2 5a2 2 0 012-2h1.28a2 2 0 011.9 1.368l.6 1.8a2 2 0 01-.45 2.02l-1.02 1.02a16 16 0 006.58 6.58l1.02-1.02a2 2 0 012.02-.45l1.8.6A2 2 0 0121 18.72V20a2 2 0 01-2 2h-1C9.82 22 2 14.18 2 5z" />
                  </svg>
                </span>
                <div>
                  <div className="font-semibold">+92 330 6963582</div>
                  <div className="text-sm text-white/70">24 x 7 helpline</div>
                </div>
              </a>

              <a href="mailto:info@icqc.org" className="flex items-center gap-3 text-white/90 hover:text-white">
                <span className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: primary }}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9 6 9-6M5 6h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z" />
                  </svg>
                </span>
                <div>
                  <div className="font-semibold">info@icqc.org</div>
                  <div className="text-sm text-white/70">Email us anytime</div>
                </div>
              </a>

              <div className="flex items-center gap-3 text-white/90">
                <span className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: primary }}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 12.414a4 4 0 10-5.657 5.657l4.243 4.243a8 8 0 1011.314-11.314z" />
                  </svg>
                </span>
                <div>
                  <div className="font-semibold">Karachi, Pakistan</div>
                  <div className="text-sm text-white/70">Head office</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right form */}
          <div className="rounded-2xl border border-white/20 bg-white/5 backdrop-blur p-6 md:p-8 shadow-xl">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-1">
                <label className="block text-sm text-white/80 mb-1">Name</label>
                <input type="text" className="w-full rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-white/40" placeholder="Your name" />
              </div>
              <div className="md:col-span-1">
                <label className="block text-sm text-white/80 mb-1">Email</label>
                <input type="email" className="w-full rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-white/40" placeholder="you@email.com" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm text-white/80 mb-1">Company (optional)</label>
                <input type="text" className="w-full rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-white/40" placeholder="Organization" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm text-white/80 mb-1">Message</label>
                <textarea rows={5} className="w-full rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-white/40" placeholder="How can we help?" />
              </div>
              <div className="md:col-span-2 flex items-center justify-between">
                <p className="text-xs text-white/60">By sending, you agree to our privacy policy.</p>
                <button type="button" className="px-6 py-3 rounded-xl text-white font-semibold shadow-lg transition-transform hover:scale-[1.02]" style={{ backgroundColor: primary }}>
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
