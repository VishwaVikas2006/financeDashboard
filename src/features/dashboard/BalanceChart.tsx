import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Card } from '../../components/ui/Card';
import { useFinanceStore } from '../../store/financeStore';
import { formatShortDate, formatCurrency } from '../../utils/formatting';

export const BalanceChart: React.FC = () => {
  const { balanceHistory, isDarkMode } = useFinanceStore();
  const data = balanceHistory();

  if (data.length === 0) {
    return (
      <Card title="Balance Over Time" className="col-span-full lg:col-span-2">
        <div className="h-80 flex items-center justify-center text-gray-500 dark:text-gray-400">
          No data available
        </div>
      </Card>
    );
  }

  return (
    <Card title="Balance Over Time" className="col-span-full lg:col-span-2">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#374151' : '#e5e7eb'} />
          <XAxis
            dataKey="date"
            tickFormatter={formatShortDate}
            style={{ fontSize: '0.875rem' }}
            stroke={isDarkMode ? '#9CA3AF' : '#6B7280'}
          />
          <YAxis
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
            style={{ fontSize: '0.875rem' }}
            stroke={isDarkMode ? '#9CA3AF' : '#6B7280'}
          />
          <Tooltip
            formatter={(value: any) => formatCurrency(value)}
            labelFormatter={(label) => formatShortDate(label)}
            contentStyle={{
              backgroundColor: isDarkMode ? '#1F2937' : '#fff',
              border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
              borderRadius: '0.5rem',
              color: isDarkMode ? '#F9FAFB' : '#111827',
            }}
            labelStyle={{
              color: isDarkMode ? '#D1D5DB' : '#374151',
            }}
          />
          <Legend
            wrapperStyle={{
              color: isDarkMode ? '#D1D5DB' : '#374151',
            }}
          />
          <Line
            type="monotone"
            dataKey="balance"
            stroke="#3B82F6"
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
            strokeWidth={2}
            name="Balance"
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};
