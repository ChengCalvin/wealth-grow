import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  onSnapshot,
  Unsubscribe
} from 'firebase/firestore';
import { db } from './config';
import { BudgetCategory } from '../../types';

const COLLECTION_NAME = 'budgets';

// Convert Firestore document to BudgetCategory
const mapFirestoreToBudget = (id: string, data: Record<string, unknown>): BudgetCategory => ({
  id,
  userId: data.userId as string,
  category: data.category as string,
  limit: data.limit as number,
  month: data.month as string
});

// Add a new budget category
export const addBudgetCategory = async (
  budget: Omit<BudgetCategory, 'id'>
): Promise<string> => {
  const docRef = await addDoc(collection(db, COLLECTION_NAME), budget);
  return docRef.id;
};

// Update budget category limit
export const updateBudgetLimit = async (
  budgetId: string,
  newLimit: number
): Promise<void> => {
  const docRef = doc(db, COLLECTION_NAME, budgetId);
  await updateDoc(docRef, { limit: newLimit });
};

// Delete budget category
export const deleteBudgetCategory = async (budgetId: string): Promise<void> => {
  const docRef = doc(db, COLLECTION_NAME, budgetId);
  await deleteDoc(docRef);
};

// Subscribe to user's budgets for a specific month (real-time)
export const subscribeToBudgets = (
  userId: string,
  month: string,
  callback: (budgets: BudgetCategory[]) => void
): Unsubscribe => {
  const q = query(
    collection(db, COLLECTION_NAME),
    where('userId', '==', userId),
    where('month', '==', month)
  );

  return onSnapshot(q, (snapshot) => {
    const budgets = snapshot.docs.map((doc) =>
      mapFirestoreToBudget(doc.id, doc.data())
    );
    callback(budgets);
  });
};
