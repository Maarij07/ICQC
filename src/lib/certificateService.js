import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './firebase';
import registrationService from './registrationService';

const COLLECTION_NAME = 'certificates';

// Certificate Service Class
class CertificateService {
  constructor() {
    this.collectionRef = collection(db, COLLECTION_NAME);
  }

  // Get all certificates
  async getAllCertificates() {
    try {
      const q = query(
        this.collectionRef,
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const certificates = [];
      
      querySnapshot.forEach((doc) => {
        certificates.push({
          id: doc.id,
          key: doc.id, // For Ant Design table
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate?.() || new Date(),
          updatedAt: doc.data().updatedAt?.toDate?.() || new Date()
        });
      });
      
      return certificates;
    } catch (error) {
      console.error('Error getting certificates:', error);
      throw new Error('Failed to fetch certificates');
    }
  }

  // Get certificate by registration number
  async getCertificateByRegNumber(registrationNumber) {
    try {
      const q = query(
        this.collectionRef,
        where('registrationNumber', '==', registrationNumber)
      );
      const querySnapshot = await getDocs(q);
      
      if (querySnapshot.empty) {
        return null;
      }
      
      const doc = querySnapshot.docs[0];
      return {
        id: doc.id,
        key: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate?.() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate?.() || new Date()
      };
    } catch (error) {
      console.error('Error getting certificate by registration number:', error);
      throw new Error('Failed to fetch certificate');
    }
  }

  // Get certificate by ID
  async getCertificateById(id) {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return {
          id: docSnap.id,
          key: docSnap.id,
          ...docSnap.data(),
          createdAt: docSnap.data().createdAt?.toDate?.() || new Date(),
          updatedAt: docSnap.data().updatedAt?.toDate?.() || new Date()
        };
      } else {
        return null;
      }
    } catch (error) {
      console.error('Error getting certificate by ID:', error);
      throw new Error('Failed to fetch certificate');
    }
  }

  // Add new certificate
  async addCertificate(certificateData) {
    try {
      // Check if registration number already exists
      const exists = await registrationService.checkRegistrationExists(certificateData.registrationNumber);
      if (exists) {
        throw new Error('Registration number already exists');
      }

      const docRef = await addDoc(this.collectionRef, {
        ...certificateData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      
      // Add registration number to the registry
      await registrationService.addRegistrationNumber(certificateData.registrationNumber, docRef.id);
      
      // Return the newly created certificate
      return await this.getCertificateById(docRef.id);
    } catch (error) {
      console.error('Error adding certificate:', error);
      throw error; // Re-throw to preserve the specific error message
    }
  }

  // Update certificate
  async updateCertificate(id, certificateData) {
    try {
      // Get the current certificate to check if registration number is changing
      const currentCert = await this.getCertificateById(id);
      if (!currentCert) {
        throw new Error('Certificate not found');
      }

      // If registration number is changing, check if new number exists
      if (certificateData.registrationNumber && 
          certificateData.registrationNumber !== currentCert.registrationNumber) {
        const exists = await registrationService.checkRegistrationExists(certificateData.registrationNumber);
        if (exists) {
          throw new Error('Registration number already exists');
        }
        
        // Remove old registration number and add new one
        await registrationService.removeRegistrationNumber(currentCert.registrationNumber);
        await registrationService.addRegistrationNumber(certificateData.registrationNumber, id);
      }

      const docRef = doc(db, COLLECTION_NAME, id);
      await updateDoc(docRef, {
        ...certificateData,
        updatedAt: serverTimestamp()
      });
      
      // Return the updated certificate
      return await this.getCertificateById(id);
    } catch (error) {
      console.error('Error updating certificate:', error);
      throw error; // Re-throw to preserve the specific error message
    }
  }

  // Delete certificate
  async deleteCertificate(id) {
    try {
      // Get the certificate to get the registration number
      const certificate = await this.getCertificateById(id);
      if (!certificate) {
        throw new Error('Certificate not found');
      }

      // Delete the certificate document
      const docRef = doc(db, COLLECTION_NAME, id);
      await deleteDoc(docRef);
      
      // Remove registration number from the registry
      await registrationService.removeRegistrationNumber(certificate.registrationNumber);
      
      return true;
    } catch (error) {
      console.error('Error deleting certificate:', error);
      throw new Error('Failed to delete certificate');
    }
  }

  // Get certificates by status
  async getCertificatesByStatus(status) {
    try {
      const q = query(
        this.collectionRef,
        where('certificateStatus', '==', status),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const certificates = [];
      
      querySnapshot.forEach((doc) => {
        certificates.push({
          id: doc.id,
          key: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate?.() || new Date(),
          updatedAt: doc.data().updatedAt?.toDate?.() || new Date()
        });
      });
      
      return certificates;
    } catch (error) {
      console.error('Error getting certificates by status:', error);
      throw new Error('Failed to fetch certificates by status');
    }
  }

  // Search certificates
  async searchCertificates(searchTerm) {
    try {
      // Note: This is a simple implementation. For more complex search,
      // you might want to use Algolia or implement full-text search
      const allCertificates = await this.getAllCertificates();
      
      const filteredCertificates = allCertificates.filter(cert => 
        cert.registrationNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.clientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.country?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.standard?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      
      return filteredCertificates;
    } catch (error) {
      console.error('Error searching certificates:', error);
      throw new Error('Failed to search certificates');
    }
  }

  // Get statistics
  async getStatistics() {
    try {
      const certificates = await this.getAllCertificates();
      
      const stats = {
        total: certificates.length,
        active: certificates.filter(c => c.certificateStatus === 'Active').length,
        expired: certificates.filter(c => c.certificateStatus === 'Expired').length,
        revoked: certificates.filter(c => c.certificateStatus === 'Revoked').length,
        byCountry: {},
        byStandard: {}
      };

      // Count by country
      certificates.forEach(cert => {
        if (cert.country) {
          stats.byCountry[cert.country] = (stats.byCountry[cert.country] || 0) + 1;
        }
      });

      // Count by standard
      certificates.forEach(cert => {
        if (cert.standard) {
          stats.byStandard[cert.standard] = (stats.byStandard[cert.standard] || 0) + 1;
        }
      });

      return stats;
    } catch (error) {
      console.error('Error getting statistics:', error);
      throw new Error('Failed to fetch statistics');
    }
  }
}

// Create and export a single instance
const certificateService = new CertificateService();
export default certificateService;