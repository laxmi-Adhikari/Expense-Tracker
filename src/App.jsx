import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import AddTransaction from './components/AddTransaction';
import Transactions from './components/Transactions';

const STORAGE_KEY = 'smart_expense_transactions_v1';

const generateId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

export default function App() {
  const [view, setView] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [modal, setModal] = useState({ open: false, type: null, id: null });
  const [filters, setFilters] = useState({
    search: '',
    type: 'all',
    category: 'all',
    date: '',
  });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setTransactions(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load transactions from LocalStorage', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const handleTransactionSave = (data) => {
    if (modal.id) {
      setTransactions((prev) =>
        prev.map((t) =>
          t.id === modal.id
            ? { ...t, title: data.title.trim(), amount: Number(data.amount), category: data.category, date: data.date }
            : t
        )
      );
    } else {
      const tx = {
        id: generateId(),
        type: modal.type,
        title: data.title.trim(),
        amount: Number(data.amount),
        category: data.category,
        date: data.date,
        createdAt: new Date().toISOString(),
      };
      setTransactions((prev) => [tx, ...prev]);
    }
    setModal({ open: false, type: null, id: null });
  };

  const handleDeleteTransaction = (id) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) return;
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const handleEditTransaction = (id) => {
    const tx = transactions.find((t) => t.id === id);
    if (tx) setModal({ open: true, type: tx.type, id: tx.id });
  };

  const openAdd = (type) => setModal({ open: true, type, id: null });
  const closeModal = () => setModal({ open: false, type: null, id: null });
  const toggleSidebar = () => {
    if (window.matchMedia('(max-width: 900px)').matches) {
      setMobileSidebarOpen((prev) => !prev);
    } else {
      setMobileSidebarOpen(false);
      setSidebarCollapsed((prev) => !prev);
    }
  };
  const selectView = (nextView) => {
    setView(nextView);
    setMobileSidebarOpen(false);
  };

  const filterHandlers = {
    onSearch: (value) => setFilters((prev) => ({ ...prev, search: value })),
    onType: (value) => setFilters((prev) => ({ ...prev, type: value })),
    onCategory: (value) => setFilters((prev) => ({ ...prev, category: value })),
    onDate: (value) => setFilters((prev) => ({ ...prev, date: value })),
    onReset: () => setFilters({ search: '', type: 'all', category: 'all', date: '' }),
  };

  return (
    <div className={`app ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>
      {mobileSidebarOpen && (
        <button
          className="sidebar-backdrop"
          onClick={() => setMobileSidebarOpen(false)}
          aria-label="Close navigation menu"
        />
      )}
      <Sidebar
        view={view}
        onSelect={selectView}
        collapsed={sidebarCollapsed}
        open={mobileSidebarOpen}
      />
      <div className="main">
        <Header
          view={view}
          onAdd={() => openAdd(view === 'income' ? 'income' : 'expense')}
          onMenuToggle={toggleSidebar}
        />
        <div className="page">
          {view === 'dashboard' && (
            <Dashboard transactions={transactions} onEdit={handleEditTransaction} onDelete={handleDeleteTransaction} />
          )}
          {(view === 'income' || view === 'expenses') && (
            <div>
              <button
                className="btn-add"
                style={{ marginBottom: '1.5rem' }}
                onClick={() => openAdd(view === 'income' ? 'income' : 'expense')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                Add {view === 'income' ? 'Income' : 'Expense'}
              </button>
              <Transactions
                transactions={transactions.filter((t) => t.type === (view === 'income' ? 'income' : 'expense'))}
                onEdit={handleEditTransaction}
                onDelete={handleDeleteTransaction}
              />
            </div>
          )}
          {view === 'transactions' && (
            <Transactions
              transactions={transactions}
              onEdit={handleEditTransaction}
              onDelete={handleDeleteTransaction}
              filters={{ ...filters, ...filterHandlers }}
            />
          )}
        </div>
      </div>
      {modal.open && (
        <AddTransaction
          type={modal.type}
          transaction={modal.id ? transactions.find((t) => t.id === modal.id) : null}
          onSave={handleTransactionSave}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
