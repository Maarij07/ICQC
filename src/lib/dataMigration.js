import certificateService from './certificateService';

// Sample certificate data
const sampleCertificate = {
  clientName: 'A.Y.Z',
  registrationNumber: 'ICQC-2509-001',
  country: 'Pakistan',
  address: '',
  standard: 'ISO 9001:2015',
  scope: 'certification',
  issueDate: '',
  registrationDue: '26/09/2025',
  expiryDate: '',
  certificateStatus: 'Active'
};

// Migration function to initialize Firebase with sample data
export async function migrateSampleData() {
  try {
    console.log('Starting data migration...');
    
    // Check if sample certificate already exists
    const existingCert = await certificateService.getCertificateByRegNumber('ICQC-2509-001');
    
    if (existingCert) {
      console.log('Sample certificate already exists in Firebase');
      return existingCert;
    }
    
    // Add sample certificate to Firebase
    const newCert = await certificateService.addCertificate(sampleCertificate);
    console.log('Sample certificate added to Firebase:', newCert.registrationNumber);
    
    return newCert;
  } catch (error) {
    console.error('Error during data migration:', error);
    throw error;
  }
}

// Function to migrate from localStorage to Firebase
export async function migrateFromLocalStorage() {
  try {
    console.log('Migrating from localStorage to Firebase...');
    
    // Get data from localStorage
    const localData = localStorage.getItem('admin_certificates');
    if (!localData) {
      console.log('No localStorage data found');
      return;
    }
    
    const certificates = JSON.parse(localData);
    const migratedCerts = [];
    
    for (const cert of certificates) {
      // Remove the 'key' field as it's not needed in Firebase
      const { key: _key, createdAt: _createdAt, updatedAt: _updatedAt, ...certificateData } = cert;
      void _key; void _createdAt; void _updatedAt;
      
      // Check if certificate already exists in Firebase
      const existingCert = await certificateService.getCertificateByRegNumber(certificateData.registrationNumber);
      
      if (!existingCert) {
        const newCert = await certificateService.addCertificate(certificateData);
        migratedCerts.push(newCert);
        console.log(`Migrated certificate: ${certificateData.registrationNumber}`);
      } else {
        console.log(`Certificate already exists: ${certificateData.registrationNumber}`);
        migratedCerts.push(existingCert);
      }
    }
    
    console.log(`Migration completed. ${migratedCerts.length} certificates processed`);
    return migratedCerts;
  } catch (error) {
    console.error('Error during localStorage migration:', error);
    throw error;
  }
}

// Function to clear localStorage after successful migration
export function clearLocalStorage() {
  try {
    localStorage.removeItem('admin_certificates');
    console.log('localStorage cleared after migration');
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
}