# Finance Dashboard UI

A clean, modern, and responsive finance dashboard built with React, TypeScript, and Tailwind CSS. This project demonstrates professional-grade frontend development with best practices in component architecture, state management, and UX design.

## 🎯 Features

### Core Features
- **Dashboard Overview**
  - Summary cards showing Total Balance, Income, and Expenses
  - Line chart visualizing balance over time
  - Pie chart showing spending by category

- **Transactions Management**
  - Comprehensive transaction table with sorting and filtering
  - Search functionality (by category/description)
  - Filter by transaction type (Income/Expense)
  - Sort by date or amount
  - Export transactions to CSV

- **Role-Based UI**
  - **Viewer Role**: Read-only access to financial data
  - **Admin Role**: Full CRUD operations on transactions
  - Easy role switching in header

- **Insights Section**
  - Highest spending category analysis
  - Monthly comparison (This month vs Last month)
  - Savings overview and trends

- **Additional Features**
  - Dark mode toggle (persistent)
  - Responsive mobile + desktop design
  - LocalStorage persistence for all data
  - Empty state handling
  - Smooth animations and transitions
  - Accessible form inputs

## 🛠 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety and better DX
- **Tailwind CSS 3** - Utility-first styling
- **Recharts** - Data visualization
- **Zustand** - Lightweight state management
- **Vite** - Fast build tool and dev server

## 📁 Project Structure

```
src/
├── components/
│   └── ui/                    # Reusable UI components
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Input.tsx
│       ├── Badge.tsx
│       └── Modal.tsx
├── features/
│   ├── dashboard/             # Dashboard feature
│   │   ├── DashboardSummary.tsx
│   │   ├── BalanceChart.tsx
│   │   └── SpendingPieChart.tsx
│   ├── transactions/          # Transactions feature
│   │   └── TransactionsTable.tsx
│   └── insights/              # Insights feature
│       └── InsightsSection.tsx
├── layouts/
│   ├── Header.tsx             # Top navigation
│   └── Layout.tsx             # Main layout wrapper
├── pages/
│   └── DashboardPage.tsx       # Main dashboard page
├── store/
│   └── financeStore.ts        # Zustand state management
├── hooks/                     # Custom React hooks (extensible)
├── utils/
│   └── formatting.ts          # Formatting utilities
├── types/
│   └── index.ts               # TypeScript interfaces
├── data/
│   └── mockData.ts            # Mock transaction data
├── App.tsx                    # Root component
├── main.tsx                   # Entry point
└── index.css                  # Global styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ (preferably 18+)
- npm or yarn

### Installation

1. **Clone or Navigate to Project**
   ```bash
   cd finance-dashboard
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   
   The app will open automatically at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

This generates an optimized build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 💡 Key Design Decisions

### 1. State Management with Zustand
- **Why**: Lightweight, minimal boilerplate compared to Redux
- **Benefits**: 
  - Simple middleware for localStorage persistence
  - Computed selectors for derived state
  - TypeScript-friendly

### 2. Component Architecture
- **UI Components**: Reusable, unstyled components in `components/ui`
- **Feature Components**: Feature-specific business logic in `features/`
- **Page Components**: Page-level composition in `pages/`
- **Separation of Concerns**: Each component has a single responsibility

### 3. Responsive Design
- Mobile-first approach using Tailwind's responsive utilities
- Cards stack on mobile, arranged in grids on larger screens
- Touch-friendly button sizes
- Readable font sizes across devices

### 4. TypeScript Usage
- Strong typing for all components and functions
- Type-safe props using React.FC<Props>
- Comprehensive type definitions in `types/index.ts`
- No `any` types used

### 5. Mock Data & Persistence
- 30 realistic transactions with variety
- localStorage persistence using Zustand middleware
- Data survives page refreshes

## 📊 Data Structure

### Transaction
```typescript
interface Transaction {
  id: string;
  date: string;          // ISO format (YYYY-MM-DD)
  amount: number;
  category: string;      // Food, Travel, Bills, Shopping, Salary
  type: 'income' | 'expense';
  description: string;
}
```

### Store State
- `transactions`: Array of all transactions
- `role`: Current user role (viewer/admin)
- `isDarkMode`: Dark mode toggle state
- `filterOptions`: Current filter/sort settings

### Computed Values
- `filteredTransactions()`: Transactions after applying all filters
- `dashboardStats()`: Total balance, income, expenses
- `categorySpending()`: Breakdown by category with percentages
- `balanceHistory()`: Balance progression over time
- `insights()`: Derived insights and trends

## 🎨 UI Components

### Available Components

1. **Button**
   - Variants: primary, secondary, danger, ghost
   - Sizes: sm, md, lg
   - Loading state support

2. **Card**
   - Title and subtitle support
   - Hover effects
   - Flexible content

3. **StatCard**
   - Icon support
   - Trend indicators
   - Color variants

4. **Input**
   - Label and error support
   - Icon inside input
   - Flexible styling

5. **Select**
   - Dropdown with options
   - Label support

6. **Badge**
   - Variants: success, danger, warning, info
   - Sizes: sm, md

7. **Modal**
   - Smooth animations
   - Custom actions
   - Backdrop click handling

8. **EmptyState**
   - Consistent empty state UI
   - Icon, title, and message
   - Optional action

## 🔄 Feature Walkthrough

### Dashboard Summary
- Displays three cards: Total Balance, Income, Expenses
- Updates in real-time as transactions change
- Color-coded for quick scanning

### Balance Chart
- Line chart showing balance progression
- Tooltip on hover with currency formatting
- Responsive height

### Spending Pie Chart
- Visual breakdown of expenses by category
- Percentage labels on slices
- Color-coded by category

### Transactions Table
- Sortable by date/amount
- Filterable by type and search query
- Admin role allows add/delete operations
- CSV export functionality

### Insights
- Top spending category
- Month-over-month comparison
- Total savings with trend indicator

## 🔐 Role-Based Access

### Viewer Role
- ✅ View all data
- ✅ See charts and insights
- ✅ Filter and export data
- ❌ Cannot modify data

### Admin Role
- ✅ All Viewer permissions
- ✅ Add new transactions
- ✅ Delete transactions
- ✅ Edit existing transactions (extensible)

## 📝 Code Quality

### Practices Implemented
- ✅ Type safety with TypeScript
- ✅ DRY (Don't Repeat Yourself) principles
- ✅ Proper separation of concerns
- ✅ Reusable components
- ✅ Meaningful variable/function names
- ✅ Proper error handling
- ✅ Accessibility considerations (semantic HTML, ARIA labels)

### Performance
- Efficient re-renders using Zustand selectors
- Memoization opportunities in large lists (extensible)
- Lazy loading ready for future routes
- Optimized bundle with tree-shaking

## 🎯 Future Enhancements

- [ ] Budget management and alerts
- [ ] Recurring transaction templates
- [ ] Multiple accounts
- [ ] Advanced analytics and forecasting
- [ ] Real API integration
- [ ] User authentication
- [ ] Data export (PDF, Excel)
- [ ] Custom date range selection
- [ ] Goal tracking
- [ ] Mobile app (React Native)

## 🐛 Known Limitations & Notes

1. **Mock Data Only**: Uses localStorage only; no backend
2. **Single User**: No multi-user support
3. **Simulated Insights**: Trend calculations are simplified
4. **No Edit Modal**: Delete-only for transactions (can be extended)

## 🧪 Testing Recommendations

For a production app:
1. Add unit tests for store actions
2. Add component tests (React Testing Library)
3. Add integration tests
4. Add E2E tests (Cypress/Playwright)

## 📖 Component Usage Examples

### Using the Store
```typescript
import { useFinanceStore } from './store/financeStore';

function MyComponent() {
  const { transactions, role, addTransaction } = useFinanceStore();
  
  // Use the state and actions
}
```

### Using UI Components
```typescript
import { Button } from './components/ui/Button';
import { Card } from './components/ui/Card';

function MyCard() {
  return (
    <Card title="My Title">
      <p>Content here</p>
      <Button variant="primary" onClick={() => {}}>
        Click me
      </Button>
    </Card>
  );
}
```

## 🤝 Contributing

This is an evaluation project. Feel free to fork and enhance with additional features!

## 📄 License

This project is open source and available for educational purposes.

---

**Built with ❤️ for demonstrating frontend best practices**
