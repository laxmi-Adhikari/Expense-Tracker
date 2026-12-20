import { useMemo } from 'react';

const formatMoney = (value) => {
  return `Rs. ${new Intl.NumberFormat('en-NP').format(Number(value || 0))}`;
};

const formatDate = (value) => {
  const d = new Date(value);
  return isNaN(d) ? value : d.toLocaleDateString('en-NP', { day: 'numeric', month: 'short', year: 'numeric' });
};

export default function Transactions({ transactions, onEdit, onDelete, filters }) {
  const categoryOptions = useMemo(() => {
    const cats = new Set(transactions.map((t) => t.category));
    return Array.from(cats).sort();
  }, [transactions]);

  const currentFilters = filters || { search: '', type: 'all', category: 'all', date: '' };
  const { search, type, category, date } = currentFilters;

  const filtered = useMemo(() => {
    return transactions.filter((tx) => {
      const matchesSearch = tx.title.toLowerCase().includes(search.toLowerCase());
      const matchesType = type === 'all' || tx.type === type;
      const matchesCategory = category === 'all' || tx.category === category;
      const matchesDate = !date || tx.date === date;
      return matchesSearch && matchesType && matchesCategory && matchesDate;
    });
  }, [transactions, search, type, category, date]);

  const sorted = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));

  const hasFilters = !!filters;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>All Transactions</h2>
          <p className="page-subtitle">Every income and expense in one place</p>
        </div>
      </div>

      {hasFilters && (
        <div className="filters">
          <div className="filter-group">
            <span className="filter-label">Search</span>
            <input
              className="filter-input"
              placeholder="Search by title..."
              value={search}
              onChange={(e) => currentFilters.onSearch(e.target.value)}
            />
          </div>
          <div className="filter-group">
            <span className="filter-label">Type</span>
            <select className="filter-select" value={type} onChange={(e) => currentFilters.onType(e.target.value)}>
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div className="filter-group">
            <span className="filter-label">Category</span>
            <select className="filter-select" value={category} onChange={(e) => currentFilters.onCategory(e.target.value)}>
              <option value="all">All Categories</option>
              {categoryOptions.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <span className="filter-label">Date</span>
            <input className="filter-input" type="date" value={date} onChange={(e) => currentFilters.onDate(e.target.value)} />
          </div>
          <button className="btn btn-outline btn-sm" onClick={currentFilters.onReset}>
            Reset
          </button>
        </div>
      )}

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Type</th>
              <th>Category</th>
              <th>Date</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
              <th style={{ textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((tx) => (
              <tr key={tx.id}>
                <td>
                  <div className="transaction-title">{tx.title}</div>
                </td>
                <td>
                  <span className={`transaction-type ${tx.type === 'income' ? 'type-income' : 'type-expense'}`}>
                    {tx.type === 'income' ? '▲ Income' : '▼ Expense'}
                  </span>
                </td>
                <td><span className="category-badge">{tx.category}</span></td>
                <td><span className="transaction-date">{formatDate(tx.date)}</span></td>
                <td style={{ textAlign: 'right' }}>
                  <span className={`transaction-amount ${tx.type === 'income' ? 'amount-income' : 'amount-expense'}`}>
                    {tx.type === 'income' ? '+' : '-'} {formatMoney(tx.amount)}
                  </span>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <button className="btn-icon edit" onClick={() => onEdit(tx.id)} title="Edit">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><polyline points="22.4 18.14 18.4 14.14 18.4 10 14.4 10"></polyline></svg>
                  </button>
                  <button className="btn-icon delete" onClick={() => onDelete(tx.id)} title="Delete">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                  </button>
                </td>
              </tr>
            ))}
            {sorted.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
                  No transactions found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
