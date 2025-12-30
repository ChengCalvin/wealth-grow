export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
}

export interface UserSettings {
  defaultCategories: string[];
  overallBudgetLimit?: number;
}
