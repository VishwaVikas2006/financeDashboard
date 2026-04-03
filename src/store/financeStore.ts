import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  Transaction,
  UserRole,
  FilterOptions,
  DashboardStats,
  Insights,
  CategorySpending,
  BalanceHistory,
} from '../types/index';
import { MOCK_TRANSACTIONS } from '../data/mockData';
import { getCurrentMonth, getPreviousMonth } from '../utils/formatting';

interface FinanceStore {
  // State
  transactions: Transaction[];
  role: UserRole;
  isDarkMode: boolean;
  filterOptions: FilterOptions;

  // Computed
  filteredTransactions: () => Transaction[];
  dashboardStats: () => DashboardStats;
  categorySpending: () => CategorySpending[];
  balanceHistory: () => BalanceHistory[];
  insights: () => Insights;

  // Actions
  setRole: (role: UserRole) => void;
  toggleDarkMode: () => void;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  setFilterOptions: (options: Partial<FilterOptions>) => void;
  resetFilters: () => void;
  clearAllTransactions: () => void;
}

const getInitialTransactions = (): Transaction[] => {
  return MOCK_TRANSACTIONS;
};

export const useFinanceStore = create<FinanceStore>()(
  persist(
    (set, get) => ({
      // State
      transactions: getInitialTransactions(),
      role: 'viewer',
      isDarkMode: false,
      filterOptions: {
        sortBy: 'date',
        sortOrder: 'desc',
      },

      // Computed
      filteredTransactions: () => {
        const { transactions, filterOptions } = get();
        let filtered = [...transactions];

        if (filterOptions.type) {
          filtered = filtered.filter(t => t.type === filterOptions.type);
        }

        if (filterOptions.searchQuery) {
          const query = filterOptions.searchQuery.toLowerCase();
          filtered = filtered.filter(
            t =>
              t.category.toLowerCase().includes(query) ||
              t.description.toLowerCase().includes(query)
          );
        }

        if (filterOptions.sortBy === 'date') {
          filtered.sort((a, b) => {
            const dateA = new Date(a.date).getTime();
            const dateB = new Date(b.date).getTime();
            return filterOptions.sortOrder === 'desc'
              ? dateB - dateA
              : dateA - dateB;
          });
        } else if (filterOptions.sortBy === 'amount') {
          filtered.sort((a, b) =>
            filterOptions.sortOrder === 'desc'
              ? b.amount - a.amount
              : a.amount - b.amount
          );
        }

        return filtered;
      },

      dashboardStats: () => {
        const { transactions } = get();
        const totalIncome = transactions
          .filter(t => t.type === 'income')
          .reduce((sum, t) => sum + t.amount, 0);
        const totalExpenses = transactions
          .filter(t => t.type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0);

        return {
          totalBalance: totalIncome - totalExpenses,
          totalIncome,
          totalExpenses,
          monthlyChange: 0,
        };
      },

      categorySpending: () => {
        const { transactions } = get();
        const expenses = transactions.filter(t => t.type === 'expense');
        const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);

        const categoryMap = new Map<string, number>();
        expenses.forEach(t => {
          categoryMap.set(t.category, (categoryMap.get(t.category) || 0) + t.amount);
        });

        return Array.from(categoryMap.entries())
          .map(([category, amount]) => ({
            category,
            amount,
            percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0,
          }))
          .sort((a, b) => b.amount - a.amount);
      },

      balanceHistory: () => {
        const { transactions } = get();
        const sortedTransactions = [...transactions].sort(
          (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
        );

        let balance = 0;
        const history: BalanceHistory[] = [];
        const dateIndexMap = new Map<string, number>();

        sortedTransactions.forEach(t => {
          balance += t.type === 'income' ? t.amount : -t.amount;
          if (dateIndexMap.has(t.date)) {
            // Update existing entry for this date
            history[dateIndexMap.get(t.date)!].balance = balance;
          } else {
            dateIndexMap.set(t.date, history.length);
            history.push({ date: t.date, balance });
          }
        });

        return history;
      },

      insights: () => {
        const { transactions, categorySpending: getCategorySpending } = get();

        const spending = getCategorySpending();
        const highestSpendingCategory = spending[0] || null;

        const currentMonth = getCurrentMonth();
        const previousMonth = getPreviousMonth();

        const currentMonthExpenses = transactions
          .filter(
            t =>
              t.type === 'expense' &&
              t.date.startsWith(currentMonth)
          )
          .reduce((sum, t) => sum + t.amount, 0);

        const previousMonthExpenses = transactions
          .filter(
            t =>
              t.type === 'expense' &&
              t.date.startsWith(previousMonth)
          )
          .reduce((sum, t) => sum + t.amount, 0);

        const monthlyComparison = {
          thisMonth: currentMonthExpenses,
          lastMonth: previousMonthExpenses,
          percentageChange:
            previousMonthExpenses > 0
              ? ((currentMonthExpenses - previousMonthExpenses) / previousMonthExpenses) * 100
              : 0,
        };

        const totalIncome = transactions
          .filter(t => t.type === 'income')
          .reduce((sum, t) => sum + t.amount, 0);
        const totalExpenses = transactions
          .filter(t => t.type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0);
        const totalSavings = totalIncome - totalExpenses;

        const savingsTrend = totalSavings > 0 ? 5 : -5;

        return {
          highestSpendingCategory,
          monthlyComparison,
          totalSavings,
          savingsTrend,
        };
      },

      // Actions
      setRole: (role: UserRole) => set({ role }),

      toggleDarkMode: () =>
        set(state => ({ isDarkMode: !state.isDarkMode })),

      addTransaction: (transaction: Omit<Transaction, 'id'>) => {
        set(state => ({
          transactions: [
            {
              ...transaction,
              id: Date.now().toString(),
            },
            ...state.transactions,
          ],
        }));
      },

      deleteTransaction: (id: string) =>
        set(state => ({
          transactions: state.transactions.filter(t => t.id !== id),
        })),

      updateTransaction: (id: string, updates: Partial<Transaction>) =>
        set(state => ({
          transactions: state.transactions.map(t =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      setFilterOptions: (options: Partial<FilterOptions>) =>
        set(state => ({
          filterOptions: { ...state.filterOptions, ...options },
        })),

      resetFilters: () =>
        set({
          filterOptions: {
            sortBy: 'date',
            sortOrder: 'desc',
          },
        }),

      clearAllTransactions: () => set({ transactions: [] }),
    }),
    {
      name: 'finance-dashboard-store',
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        isDarkMode: state.isDarkMode,
      }),
    }
  )
);
