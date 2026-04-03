export type UserRole = 'viewer' | 'admin';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
  description: string;
}

export interface CategorySpending {
  category: string;
  amount: number;
  percentage: number;
}

export interface BalanceHistory {
  date: string;
  balance: number;
}

export interface DashboardStats {
  totalBalance: number;
  totalIncome: number;
  totalExpenses: number;
  monthlyChange: number;
}

export interface Insights {
  highestSpendingCategory: CategorySpending | null;
  monthlyComparison: {
    thisMonth: number;
    lastMonth: number;
    percentageChange: number;
  };
  totalSavings: number;
  savingsTrend: number;
}

export interface FilterOptions {
  type?: TransactionType;
  searchQuery?: string;
  sortBy?: 'date' | 'amount';
  sortOrder?: 'asc' | 'desc';
}
