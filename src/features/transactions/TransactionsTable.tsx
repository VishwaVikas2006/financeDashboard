import { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Input, Select } from '../../components/ui/Input';
import { Badge, Modal } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useFinanceStore } from '../../store/financeStore';
import { formatDate, formatCurrency, exportToCSV } from '../../utils/formatting';
import { EmptyState } from '../../components/ui/Badge';

export const TransactionsTable: React.FC = () => {
  const {
    filteredTransactions,
    deleteTransaction,
    setFilterOptions,
    filterOptions,
    role,
    addTransaction,
  } = useFinanceStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<{
    description: string;
    amount: string;
    category: string;
    type: 'income' | 'expense';
  }>({
    description: '',
    amount: '',
    category: 'Food',
    type: 'expense',
  });

  const transactions = filteredTransactions();

  const handleAddTransaction = () => {
    if (!formData.description || !formData.amount) {
      alert('Please fill all fields');
      return;
    }

    addTransaction({
      date: new Date().toISOString().split('T')[0],
      description: formData.description,
      amount: parseFloat(formData.amount),
      category: formData.category,
      type: formData.type,
    });

    setFormData({ description: '', amount: '', category: 'Food', type: 'expense' });
    setIsModalOpen(false);
  };

  const handleExport = () => {
    exportToCSV(transactions, `transactions-${new Date().toISOString().split('T')[0]}.csv`);
  };

  return (
    <>
      <Card title="Transactions" className="col-span-full">
        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Input
            placeholder="Search by name or category..."
            value={filterOptions.searchQuery || ''}
            onChange={(e) => setFilterOptions({ searchQuery: e.target.value })}
            icon="🔍"
          />

          <Select
            options={[
              { value: '', label: 'All Types' },
              { value: 'income', label: 'Income' },
              { value: 'expense', label: 'Expense' },
            ]}
            value={filterOptions.type || ''}
            onChange={(e) =>
              setFilterOptions({
                type: (e.target.value as 'income' | 'expense') || undefined,
              })
            }
          />

          <Select
            options={[
              { value: 'date', label: 'Sort by Date' },
              { value: 'amount', label: 'Sort by Amount' },
            ]}
            value={filterOptions.sortBy || 'date'}
            onChange={(e) => setFilterOptions({ sortBy: e.target.value as 'date' | 'amount' })}
          />

          <Select
            options={[
              { value: 'desc', label: 'Newest First' },
              { value: 'asc', label: 'Oldest First' },
            ]}
            value={filterOptions.sortOrder || 'desc'}
            onChange={(e) => setFilterOptions({ sortOrder: e.target.value as 'asc' | 'desc' })}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {role === 'admin' && (
            <Button size="sm" onClick={() => setIsModalOpen(true)}>
              + Add Transaction
            </Button>
          )}
          <Button size="sm" variant="secondary" onClick={handleExport}>
            📥 Export CSV
          </Button>
        </div>

        {/* Transactions Table */}
        {transactions.length === 0 ? (
          <EmptyState
            title="No transactions"
            message="Start by adding or filtering transactions"
            icon="📋"
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-200">Date</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-200">Description</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-200">Category</th>
                  <th className="px-4 py-3 text-right font-semibold text-gray-900 dark:text-gray-200">Amount</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-200">Type</th>
                  {role === 'admin' && (
                    <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-200">Actions</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr key={transaction.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition">
                    <td className="px-4 py-3 text-gray-900 dark:text-gray-200">{formatDate(transaction.date)}</td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{transaction.description}</td>
                    <td className="px-4 py-3">
                      <Badge
                        label={transaction.category}
                        variant={transaction.type === 'income' ? 'success' : 'danger'}
                        size="sm"
                      />
                    </td>
                    <td className={`px-4 py-3 text-right font-semibold ${transaction.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                      }`}>
                      {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        label={transaction.type}
                        variant={transaction.type === 'income' ? 'success' : 'danger'}
                        size="sm"
                      />
                    </td>
                    {role === 'admin' && (
                      <td className="px-4 py-3">
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => deleteTransaction(transaction.id)}
                        >
                          Delete
                        </Button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Add Transaction Modal */}
      <Modal
        isOpen={isModalOpen}
        title="Add Transaction"
        onClose={() => {
          setIsModalOpen(false);
        }}
        actions={
          <>
            <Button
              variant="ghost"
              onClick={() => {
                setIsModalOpen(false);
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleAddTransaction}>Add</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Description"
            placeholder="Enter transaction description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />

          <Input
            label="Amount"
            type="number"
            step="0.01"
            placeholder="0.00"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          />

          <Select
            label="Category"
            options={[
              { value: 'Food', label: 'Food' },
              { value: 'Travel', label: 'Travel' },
              { value: 'Bills', label: 'Bills' },
              { value: 'Shopping', label: 'Shopping' },
              { value: 'Salary', label: 'Salary' },
            ]}
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          />

          <Select
            label="Type"
            options={[
              { value: 'expense', label: 'Expense' },
              { value: 'income', label: 'Income' },
            ]}
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value as 'expense' | 'income' })}
          />
        </div>
      </Modal>
    </>
  );
};
