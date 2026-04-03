import { StatCard } from '../../components/ui/Card';
import { useFinanceStore } from '../../store/financeStore';
import { formatCurrencyCompact } from '../../utils/formatting';

export const DashboardSummary: React.FC = () => {
  const { dashboardStats } = useFinanceStore();
  const stats = dashboardStats();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <StatCard
        label="Total Balance"
        value={formatCurrencyCompact(stats.totalBalance)}
        colorClass="bg-blue-50 dark:bg-blue-900/30 border-l-4 border-blue-500"
        icon="💰"
      />
      <StatCard
        label="Total Income"
        value={formatCurrencyCompact(stats.totalIncome)}
        colorClass="bg-green-50 dark:bg-green-900/30 border-l-4 border-green-500"
        icon="📈"
      />
      <StatCard
        label="Total Expenses"
        value={formatCurrencyCompact(stats.totalExpenses)}
        colorClass="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500"
        icon="📉"
      />
    </div>
  );
};
