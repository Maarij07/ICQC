import { 
  collection, 
  getDocs, 
  addDoc, 
  deleteDoc,
  query,
  where,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './firebase';

const COLLECTION_NAME = 'registration_numbers';

class RegistrationService {
  constructor() {
    this.collectionRef = collection(db, COLLECTION_NAME);
  }

  // Check if registration number exists
  async checkRegistrationExists(registrationNumber) {
    try {
      const q = query(
        this.collectionRef,
        where('registrationNumber', '==', registrationNumber)
      );
      const querySnapshot = await getDocs(q);
      
      return !querySnapshot.empty;
    } catch (error) {
      console.error('Error checking registration number:', error);
      return false; // Return false on error to not block the user
    }
  }

  // Add registration number to the list
  async addRegistrationNumber(registrationNumber, certificateId) {
    try {
      await addDoc(this.collectionRef, {
        registrationNumber,
        certificateId,
        createdAt: serverTimestamp()
      });
      return true;
    } catch (error) {
      console.error('Error adding registration number:', error);
      throw new Error('Failed to add registration number');
    }
  }

  // Remove registration number from the list
  async removeRegistrationNumber(registrationNumber) {
    try {
      const q = query(
        this.collectionRef,
        where('registrationNumber', '==', registrationNumber)
      );
      const querySnapshot = await getDocs(q);
      
      const deletePromises = querySnapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(deletePromises);
      
      return true;
    } catch (error) {
      console.error('Error removing registration number:', error);
      throw new Error('Failed to remove registration number');
    }
  }

  // Get all registration numbers
  async getAllRegistrationNumbers() {
    try {
      const querySnapshot = await getDocs(this.collectionRef);
      const registrationNumbers = [];
      
      querySnapshot.forEach((doc) => {
        registrationNumbers.push({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate?.() || new Date()
        });
      });
      
      return registrationNumbers;
    } catch (error) {
      console.error('Error getting registration numbers:', error);
      throw new Error('Failed to fetch registration numbers');
    }
  }
}

// Create and export a single instance
const registrationService = new RegistrationService();
export default registrationService;