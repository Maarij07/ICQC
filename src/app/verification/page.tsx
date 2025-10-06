'use client';

import { useState } from 'react';
import Link from 'next/link';
import colorPalette from '../../../colors.json';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const colors = colorPalette as { [key: string]: string };

type VerifyResult = {
  status: 'verified' | 'revoked' | 'expired' | 'not_found';
  serial?: string;
  clientName?: string;
  registrationNumber?: string;
  country?: string;
  address?: string;
  standard?: string;
  scope?: string;
  issueDate?: string;
  registrationDue?: string;
  expiryDate?: string;
  certificateStatus?: string;
};

async function verifySerial(serial: string): Promise<VerifyResult> {
  try {
    const res = await fetch(`/api/verify?serial=${encodeURIComponent(serial)}`, {
      cache: 'no-store',
    });
    if (!res.ok) {
      return { status: 'not_found' };
    }
    const data = (await res.json()) as VerifyResult;
    return data;
  } catch {
    return { status: 'not_found' };
  }
}

function StatusBadge({ status }: { status: VerifyResult['status'] }) {
  const map: Record<VerifyResult['status'], { text: string; cls: string }> = {
    verified: { text: 'Verified', cls: 'bg-green-100 text-green-800 border-green-200' },
    revoked: { text: 'Revoked', cls: 'bg-red-100 text-red-800 border-red-200' },
    expired: { text: 'Expired', cls: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
    not_found: { text: 'Not Found', cls: 'bg-slate-100 text-slate-700 border-slate-200' },
  };
  const x = map[status];
  return <span className={`inline-flex items-center px-2.5 py-1 rounded border text-xs font-semibold ${x.cls}`}>{x.text}</span>;
}

export default function VerificationPage() {
  const primary = colors.hero_bg || '#2563eb';
  const [serial, setSerial] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VerifyResult | null>(null);
  const [touched, setTouched] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!serial) return;
    setLoading(true);
    const r = await verifySerial(serial.trim());
    setResult(r);
    setLoading(false);
  };

  const example = 'ICQC-2509-001';

  return (
    <main className="min-h-screen bg-white">
      {/* Site navbar at top */}
      <Navigation />
      {/* Blue strip behind navbar for readability */}
      <div className="h-24" style={{ backgroundColor: primary }}></div>

      {/* Simple content section below */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-10 items-start">
          {/* Form */}
          <div className="lg:col-span-1">
            <form onSubmit={onSubmit} className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6">
              <label className="block text-sm font-semibold text-slate-700 mb-2" htmlFor="serial">Certificate Serial Number</label>
              <input
                id="serial"
                type="text"
                inputMode="text"
                value={serial}
                onChange={(e) => setSerial(e.target.value)}
                onBlur={() => setTouched(true)}
                placeholder={example}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300"
              />
              {touched && !serial && (
                <p className="mt-2 text-xs text-red-600">Please enter a serial number.</p>
              )}

              <button
                type="submit"
                disabled={loading || !serial}
                className="mt-4 inline-flex items-center justify-center w-full px-4 py-3 rounded-lg text-white font-semibold disabled:opacity-50"
                style={{ backgroundColor: primary }}
              >
                {loading ? 'Verifying…' : 'Verify Now'}
              </button>

              <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                <span>Having a QR? You can scan it on mobile.</span>
                <Link href="/" className="underline">Back to Home</Link>
              </div>
            </form>
          </div>

          {/* Result */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 min-h-[260px]">
              {!result && (
                <div className="text-slate-500">Enter a serial and press Verify to see results.</div>
              )}
              {result && (
                <div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-slate-500">Serial</div>
                      <div className="text-lg font-semibold text-slate-900">{result.serial || serial}</div>
                    </div>
                    <StatusBadge status={result.status} />
                  </div>

                  {result.status === 'verified' && (
                    <div className="mt-6">
                      <h3 className="text-lg font-semibold text-slate-900 mb-4">Certificate Information</h3>
                      <div className="grid sm:grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-slate-500">Client Name:</div>
                          <div className="font-medium text-slate-900">{result.clientName}</div>
                        </div>
                        <div>
                          <div className="text-slate-500">Registration Number:</div>
                          <div className="font-medium text-slate-900">{result.registrationNumber}</div>
                        </div>
                        <div>
                          <div className="text-slate-500">Country:</div>
                          <div className="font-medium text-slate-900">{result.country}</div>
                        </div>
                        <div>
                          <div className="text-slate-500">Address:</div>
                          <div className="font-medium text-slate-900">{result.address || '-'}</div>
                        </div>
                        <div>
                          <div className="text-slate-500">Standard:</div>
                          <div className="font-medium text-slate-900">{result.standard}</div>
                        </div>
                        <div>
                          <div className="text-slate-500">Scope:</div>
                          <div className="font-medium text-slate-900">{result.scope}</div>
                        </div>
                        <div>
                          <div className="text-slate-500">Issue Date:</div>
                          <div className="font-medium text-slate-900">{result.issueDate || '-'}</div>
                        </div>
                        <div>
                          <div className="text-slate-500">Registration Due:</div>
                          <div className="font-medium text-slate-900">{result.registrationDue}</div>
                        </div>
                        <div>
                          <div className="text-slate-500">Expiry Date:</div>
                          <div className="font-medium text-slate-900">{result.expiryDate || '-'}</div>
                        </div>
                        <div>
                          <div className="text-slate-500">Status:</div>
                          <div className="font-medium text-green-600">{result.certificateStatus}</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {(result.status === 'expired' || result.status === 'revoked') && (
                    <div className="mt-6 text-sm text-slate-600">For assistance regarding this certificate, please contact support.</div>
                  )}

                  {result.status === 'not_found' && (
                    <div className="mt-6 text-sm text-slate-600">No certificate found with the provided serial. Please check and try again.</div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <Footer />
    </main>
  );
}
