import { NextResponse } from 'next/server';
import certificateService from '../../../lib/certificateService';

type Cert = {
  certificateStatus?: 'Active' | 'Expired' | 'Revoked' | string;
  registrationNumber?: string;
  clientName?: string;
  country?: string;
  address?: string;
  standard?: string;
  scope?: string;
  issueDate?: string;
  registrationDue?: string;
  expiryDate?: string;
};

export async function GET(req: Request) {
  const url = new URL(req.url);
  const serial = (url.searchParams.get('serial') || '').trim();

  if (!serial) {
    return NextResponse.json({ status: 'not_found', error: 'Serial number is required' }, { status: 400 });
  }

  try {
    // Query Firebase for the certificate
    const certificateUnknown = await certificateService.getCertificateByRegNumber(serial);
    
    if (!certificateUnknown) {
      return NextResponse.json({ status: 'not_found' }, { status: 404 });
    }

    // Cast to our expected shape
    const certificate = certificateUnknown as Cert;

    // Return certificate data in the format expected by the frontend
    const response = {
      status: certificate.certificateStatus === 'Active' ? 'verified' : 
              certificate.certificateStatus === 'Expired' ? 'expired' :
              certificate.certificateStatus === 'Revoked' ? 'revoked' : 'not_found',
      serial: certificate.registrationNumber,
      clientName: certificate.clientName,
      registrationNumber: certificate.registrationNumber,
      country: certificate.country,
      address: certificate.address || '',
      standard: certificate.standard,
      scope: certificate.scope,
      issueDate: certificate.issueDate || '',
      registrationDue: certificate.registrationDue || '',
      expiryDate: certificate.expiryDate || '',
      certificateStatus: certificate.certificateStatus
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error verifying certificate:', error);
    return NextResponse.json({ 
      status: 'not_found', 
      error: 'Internal server error' 
    }, { status: 500 });
  }
}
