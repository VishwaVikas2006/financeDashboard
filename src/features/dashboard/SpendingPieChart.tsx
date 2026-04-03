import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card } from '../../components/ui/Card';
import { useFinanceStore } from '../../store/financeStore';
import { formatCurrency } from '../../utils/formatting';
import { COLORS } from '../../data/mockData';
import { EmptyState } from '../../components/ui/Badge';

export const SpendingPieChart: React.FC = () => {
  const { categorySpending, isDarkMode } = useFinanceStore();
  const data = categorySpending();

  if (data.length === 0) {
    return (
      <Card title="Spending by Category" className="col-span-full md:col-span-1">
        <EmptyState
          title="No expenses"
          message="Add expenses to see your spending breakdown"
          icon="📊"
        />
      </Card>
    );
  }

  return (
    <Card title="Spending by Category" className="col-span-full md:col-span-1">
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ category, percentage }) => `${category} ${percentage.toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="amount"
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: any) => formatCurrency(value)}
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
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
};
