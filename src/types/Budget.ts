export interface BudgetCategory {
  id: string;
  userId: string;
  category: string;
  limit: number;
  month: string;  // Format: YYYY-MM
}

export interface BudgetSummary {
  category: string;
  limit: number;
  spent: number;
  percentage: number;
}

export interface MonthlyBudget {
  overall: BudgetSummary;
  categories: BudgetSummary[];
}
