import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  onSnapshot,
  Unsubscribe,
  getDocs
} from 'firebase/firestore';
import { db } from './config';
import { Person } from '../../types';

const COLLECTION_NAME = 'people';

// Convert Firestore document to Person
const mapFirestoreToPerson = (id: string, data: Record<string, unknown>): Person => ({
  id,
  userId: data.userId as string,
  name: data.name as string,
  balance: data.balance as number
});

// Add a new person
export const addPerson = async (
  userId: string,
  name: string,
  initialBalance: number = 0
): Promise<string> => {
  const docRef = await addDoc(collection(db, COLLECTION_NAME), {
    userId,
    name,
    balance: initialBalance
  });
  return docRef.id;
};

// Update person balance
export const updatePersonBalance = async (
  personId: string,
  newBalance: number
): Promise<void> => {
  const docRef = doc(db, COLLECTION_NAME, personId);
  await updateDoc(docRef, { balance: newBalance });
};

// Delete person
export const deletePerson = async (personId: string): Promise<void> => {
  const docRef = doc(db, COLLECTION_NAME, personId);
  await deleteDoc(docRef);
};

// Find person by name and userId
export const findPersonByName = async (
  userId: string,
  name: string
): Promise<Person | null> => {
  const q = query(
    collection(db, COLLECTION_NAME),
    where('userId', '==', userId),
    where('name', '==', name)
  );
  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    return null;
  }

  const doc = snapshot.docs[0];
  return mapFirestoreToPerson(doc.id, doc.data());
};

// Subscribe to user's people (real-time)
export const subscribeToPeople = (
  userId: string,
  callback: (people: Person[]) => void
): Unsubscribe => {
  const q = query(
    collection(db, COLLECTION_NAME),
    where('userId', '==', userId)
  );

  return onSnapshot(q, (snapshot) => {
    const people = snapshot.docs.map((doc) =>
      mapFirestoreToPerson(doc.id, doc.data())
    );
    callback(people);
  });
};
