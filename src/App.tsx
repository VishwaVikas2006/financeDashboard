import { Layout } from './layouts/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { useFinanceStore } from './store/financeStore';

function App() {
  const { isDarkMode } = useFinanceStore();

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <Layout>
        <DashboardPage />
      </Layout>
    </div>
  );
}

export default App;
