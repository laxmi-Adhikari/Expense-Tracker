const VIEW_TITLES = {
  dashboard: 'Dashboard',
  income: 'Income Management',
  expenses: 'Expense Management',
  transactions: 'All Transactions',
};

export default function Header({ view, onAdd, onMenuToggle }) {
  const dateTime = new Date().toLocaleDateString('en-NP', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-leading">
          <button className="mobile-menu-btn" onClick={onMenuToggle} aria-label="Toggle sidebar" title="Toggle sidebar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
          <div className="header-left">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
            <h1>{VIEW_TITLES[view] || 'Dashboard'}</h1>
          </div>
        </div>
        <div className="header-right">
          <span className="header-date">{dateTime}</span>
          {(view === 'transactions' || view === 'dashboard') && (
            <button className="btn-add" onClick={onAdd} aria-label="Add transaction">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              Add Transaction
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
