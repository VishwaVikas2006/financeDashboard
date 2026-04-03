import { DashboardSummary } from '../features/dashboard/DashboardSummary';
import { BalanceChart } from '../features/dashboard/BalanceChart';
import { SpendingPieChart } from '../features/dashboard/SpendingPieChart';
import { InsightsSection } from '../features/insights/InsightsSection';
import { TransactionsTable } from '../features/transactions/TransactionsTable';

export const DashboardPage: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Summary Cards */}
      <section>
        <DashboardSummary />
      </section>

      {/* Charts */}
      <section>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <BalanceChart />
          <SpendingPieChart />
        </div>
      </section>

      {/* Insights */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Insights</h2>
        <InsightsSection />
      </section>

      {/* Transactions */}
      <section>
        <div className="grid grid-cols-1 gap-6">
          <TransactionsTable />
        </div>
      </section>
    </div>
  );
};
