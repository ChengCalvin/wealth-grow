export type TransactionType = 'expense' | 'income' | 'payback';

export interface SplitInfo {
  personId: string;
  personName: string;
  amount: number;
  isPaid: boolean;
}

export interface Transaction {
  id: string;
  userId: string;
  date: Date;
  amount: number;        // Total amount paid
  myShare: number;       // Your portion for budget tracking
  category: string;
  description: string;
  type: TransactionType;
  splitWith?: SplitInfo;
}

export interface TransactionFormData {
  date: Date;
  amount: number;
  category: string;
  description: string;
  type: TransactionType;
  isSplit: boolean;
  splitWith?: {
    personName: string;
    splitAmount: number;
  };
}
