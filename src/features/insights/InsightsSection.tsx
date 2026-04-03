import { Card } from '../../components/ui/Card';
import { useFinanceStore } from '../../store/financeStore';
import { formatCurrency, formatCurrencyCompact } from '../../utils/formatting';
import { EmptyState } from '../../components/ui/Badge';

export const InsightsSection: React.FC = () => {
  const { insights } = useFinanceStore();
  const data = insights();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      {/* Highest Spending Category */}
      <Card title="Top Spending Category">
        {data.highestSpendingCategory ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Category</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {data.highestSpendingCategory.category}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Amount</span>
              <span className="font-semibold text-red-600 dark:text-red-400">
                {formatCurrency(data.highestSpendingCategory.amount)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Percentage</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {data.highestSpendingCategory.percentage.toFixed(1)}%
              </span>
            </div>
          </div>
        ) : (
          <EmptyState title="No data" message="Add expenses to see insights" icon="📊" />
        )}
      </Card>

      {/* Monthly Comparison */}
      <Card title="Monthly Comparison">
        <div className="space-y-4">
          <div>
            <span className="text-sm text-gray-600 dark:text-gray-400">This Month</span>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatCurrencyCompact(data.monthlyComparison.thisMonth)}
            </p>
          </div>
          <div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Last Month</span>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatCurrencyCompact(data.monthlyComparison.lastMonth)}
            </p>
          </div>
          <div className={`text-sm font-semibold ${data.monthlyComparison.percentageChange < 0
              ? 'text-green-600 dark:text-green-400'
              : 'text-red-600 dark:text-red-400'
            }`}>
            {data.monthlyComparison.percentageChange < 0 ? '📉' : '📈'}{' '}
            {Math.abs(data.monthlyComparison.percentageChange).toFixed(1)}%
          </div>
        </div>
      </Card>

      {/* Total Savings */}
      <Card title="Savings Overview">
        <div className="space-y-4">
          <div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Total Savings</span>
            <p className={`text-2xl font-bold ${data.totalSavings > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
              {formatCurrencyCompact(data.totalSavings)}
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-600 dark:text-gray-400">Trend</span>
            <span className={`font-semibold ${data.savingsTrend > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
              {data.savingsTrend > 0 ? '📈' : '📉'} {Math.abs(data.savingsTrend)}%
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
};
