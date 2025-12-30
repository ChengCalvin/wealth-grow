import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  onSnapshot,
  Timestamp,
  Unsubscribe
} from 'firebase/firestore';
import { db } from './config';
import { Transaction } from '../../types';

const COLLECTION_NAME = 'transactions';

// Convert Firestore document to Transaction
const mapFirestoreToTransaction = (id: string, data: Record<string, unknown>): Transaction => ({
  id,
  userId: data.userId as string,
  date: (data.date as Timestamp).toDate(),
  amount: data.amount as number,
  myShare: data.myShare as number,
  category: data.category as string,
  description: data.description as string,
  type: data.type as 'expense' | 'income' | 'payback',
  splitWith: data.splitWith as Transaction['splitWith']
});

// Add a new transaction
export const addTransaction = async (
  transaction: Omit<Transaction, 'id'>
): Promise<string> => {
  const docRef = await addDoc(collection(db, COLLECTION_NAME), {
    ...transaction,
    date: Timestamp.fromDate(transaction.date)
  });
  return docRef.id;
};

// Update a transaction
export const updateTransaction = async (
  id: string,
  updates: Partial<Omit<Transaction, 'id' | 'userId'>>
): Promise<void> => {
  const docRef = doc(db, COLLECTION_NAME, id);
  const dataToUpdate = updates.date
    ? { ...updates, date: Timestamp.fromDate(updates.date) }
    : updates;
  await updateDoc(docRef, dataToUpdate);
};

// Delete a transaction
export const deleteTransaction = async (id: string): Promise<void> => {
  const docRef = doc(db, COLLECTION_NAME, id);
  await deleteDoc(docRef);
};

// Subscribe to user's transactions (real-time)
export const subscribeToTransactions = (
  userId: string,
  callback: (transactions: Transaction[]) => void
): Unsubscribe => {
  const q = query(
    collection(db, COLLECTION_NAME),
    where('userId', '==', userId),
    orderBy('date', 'desc')
  );

  return onSnapshot(q, (snapshot) => {
    const transactions = snapshot.docs.map((doc) =>
      mapFirestoreToTransaction(doc.id, doc.data())
    );
    callback(transactions);
  });
};
