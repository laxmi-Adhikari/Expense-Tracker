const ICONS = {
  dashboard: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
  ),
  income: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
  ),
  expense: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
  ),
  transactions: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12h22M20 4v16M4 4v16"></path></svg>
  ),
   income: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
  ),
};

export default function Sidebar({ view, onSelect, collapsed, open }) {
  const items = [
    { key: 'dashboard', label: 'Dashboard', icon: ICONS.dashboard },
    { key: 'income', label: 'Income', icon: ICONS.income },
    { key: 'expenses', label: 'Expenses', icon: ICONS.expense },
    { key: 'transactions', label: 'Transactions', icon: ICONS.transactions },
  ];

  return (
    <aside
      className={`sidebar ${collapsed ? 'collapsed' : ''} ${open ? 'open' : ''}`}
      aria-label="Main navigation"
    >
      <div className="sidebar-brand">
        <div className="brand-lockup">
          <span className="brand-mark" aria-hidden="true">
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="6" width="18" height="14" rx="2"></rect>
              <path d="M3 9h18M16 14h2"></path>
              <path d="M6 6V4a1 1 0 0 1 1-1h11"></path>
            </svg>
          </span>
          <h2>
            <span className="brand-full">Smart Expense<br /><span className="brand-accent">Tracker</span></span>
          </h2>
        </div>
        <p>Personal finance manager</p>
      </div>
      <nav className="sidebar-nav">
        {items.map((item) => (
          <button
            key={item.key}
            className={`sidebar-item ${view === item.key ? 'active' : ''}`}
            onClick={() => onSelect(item.key)}
            aria-pressed={view === item.key}
            aria-label={item.label}
            title={item.label}
          >
            {item.icon}
            <span className="sidebar-item-label">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <p>Smart Expense Tracker</p>
        <p className="sidebar-version">v1.0.0 · LocalStorage</p>
      </div>
    </aside>
  );
}
