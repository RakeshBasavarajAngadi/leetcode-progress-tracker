import { db } from '../firebase';
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  deleteDoc, 
  query, 
  where, 
  writeBatch 
} from 'firebase/firestore';

/**
 * Firebase Firestore Service Layer
 * Decouples database mutations from state context handlers.
 */

/**
 * Fetch a user profile document (contains overall targetGoal & custom goals)
 * @param {string} uid - User ID
 */
export const fetchUserProfile = async (uid) => {
  if (!db || !uid) return null;
  const userDocRef = doc(db, 'users', uid);
  const userDocSnap = await getDoc(userDocRef);
  if (userDocSnap.exists()) {
    return userDocSnap.data();
  }
  return null;
};

/**
 * Fetch all solved problems created by a specific user
 * @param {string} uid - User ID
 */
export const fetchUserProblems = async (uid) => {
  if (!db || !uid) return [];
  const q = query(collection(db, 'problems'), where('userId', '==', uid));
  const querySnapshot = await getDocs(q);
  const fetchedProblems = [];
  querySnapshot.forEach((doc) => {
    fetchedProblems.push({ id: doc.id, ...doc.data() });
  });
  return fetchedProblems;
};

/**
 * Create or edit a problem document in Firestore
 * @param {object} problem - Problem object
 */
export const saveProblemDoc = async (problem) => {
  if (!db || !problem.id) return;
  await setDoc(doc(db, 'problems', problem.id), problem);
};

/**
 * Delete a problem document by ID from Firestore
 * @param {string} id - Problem document ID
 */
export const deleteProblemDoc = async (id) => {
  if (!db || !id) return;
  await deleteDoc(doc(db, 'problems', id));
};

/**
 * Batch delete a collection of problem documents from Firestore
 * @param {Array} problems - Array of problem objects
 */
export const batchDeleteProblems = async (problems) => {
  if (!db || !problems || problems.length === 0) return;
  const batch = writeBatch(db);
  problems.forEach(p => {
    batch.delete(doc(db, 'problems', p.id));
  });
  await batch.commit();
};

/**
 * Sync custom goals (daily, weekly, monthly) to the user profile document
 * @param {string} uid - User ID
 * @param {object} goals - Goals object
 */
export const saveUserGoals = async (uid, goals) => {
  if (!db || !uid) return;
  await setDoc(doc(db, 'users', uid), { goals }, { merge: true });
};

/**
 * Sync the cumulative target goal to the user profile document
 * @param {string} uid - User ID
 * @param {number} targetGoal - Target goal count
 */
export const saveUserTargetGoal = async (uid, targetGoal) => {
  if (!db || !uid) return;
  await setDoc(doc(db, 'users', uid), { targetGoal }, { merge: true });
};
