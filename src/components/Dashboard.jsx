import { useMemo, useState, useEffect } from 'react';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const formatMoney = (value) => {
  return `Rs. ${new Intl.NumberFormat('en-NP').format(Number(value || 0))}`;
};

const formatDate = (value) => {
  const d = new Date(value);
  return isNaN(d) ? value : d.toLocaleDateString('en-NP', { day: 'numeric', month: 'short', year: 'numeric' });
};

export default function Dashboard({ transactions, onEdit, onDelete }) {
  const incomeTransactions = transactions.filter((t) => t.type === 'income');
  const expenseTransactions = transactions.filter((t) => t.type === 'expense');

  const totalIncomeRaw = useMemo(
    () => incomeTransactions.reduce((sum, t) => sum + Number(t.amount || 0), 0),
    [incomeTransactions]
  );
  const totalExpenseRaw = useMemo(
    () => expenseTransactions.reduce((sum, t) => sum + Number(t.amount || 0), 0),
    [expenseTransactions]
  );
  const balanceRaw = totalIncomeRaw - totalExpenseRaw;

  const [animated, setAnimated] = useState({ income: 0, expense: 0, balance: 0, count: 0 });

  useEffect(() => {
    let raf;
    const start = performance.now();
    const duration = 900;
    const fromIncome = animated.income;
    const fromExpense = animated.expense;
    const fromBalance = animated.balance;
    const fromCount = animated.count;

    const tick = (now) => {
      const elapsed = now - start;
      const p = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setAnimated({
        income: fromIncome + (totalIncomeRaw - fromIncome) * ease,
        expense: fromExpense + (totalExpenseRaw - fromExpense) * ease,
        balance: fromBalance + (balanceRaw - fromBalance) * ease,
        count: fromCount + (transactions.length - fromCount) * ease,
      });
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [totalIncomeRaw, totalExpenseRaw, balanceRaw, transactions.length, animated.income, animated.expense, animated.balance, animated.count]);

  const totalIncome = animated.income;
  const totalExpense = animated.expense;
  const balance = animated.balance;
  const count = Math.round(animated.count);

  const monthlyExpenses = useMemo(() => {
    const map = {};
    expenseTransactions.forEach((t) => {
      const d = new Date(t.date);
      if (isNaN(d)) return;
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      map[key] = (map[key] || 0) + Number(t.amount || 0);
    });
    const now = new Date();
    const labels = [];
    const values = [];
    for (let i = 5; i >= 0; i -= 1) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      labels.push(`${MONTHS[d.getMonth()]} ${d.getFullYear()}`);
      values.push(map[key] || 0);
    }
    return { labels, values };
  }, [expenseTransactions]);

  const categoryExpenses = useMemo(() => {
    const map = {};
    expenseTransactions.forEach((t) => {
      map[t.category] = (map[t.category] || 0) + Number(t.amount || 0);
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [expenseTransactions]);
  const highestExpense = categoryExpenses[0] || null;

  const maxMonthly = Math.max(...monthlyExpenses.values, 0) || 1;
  const maxCategory = Math.max(...categoryExpenses.map(([, v]) => v), 0) || 1;

  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="page">
      <div className="page-header animate-fade-up">
        <div>
          <h2>Dashboard</h2>
          <p className="page-subtitle">Your financial snapshot at a glance</p>
        </div>
      </div>

      <div className="summary-grid">
        <div className={`card balance pulse-glow card-stagger-1`}>
          <div className="card-header">
            <span className="card-label">Total Balance</span>
            <div className="card-icon">&#128176;</div>
          </div>
          <div className={`card-value ${balance >= 0 ? 'balance-positive' : balance < 0 ? 'balance-negative' : 'balance-zero'}`}>
            {formatMoney(balance)}
          </div>
          <div className="card-sub">
            {totalIncomeRaw >= totalExpenseRaw ? 'Surplus' : 'Deficit'}
          </div>
        </div>
        <div className={`card income card-stagger-2`}>
          <div className="card-header">
            <span className="card-label">Total Income</span>
            <div className="card-icon">&#128177;</div>
          </div>
          <div className="card-value">{formatMoney(totalIncome)}</div>
          <div className="card-sub">{incomeTransactions.length} income(s)</div>
        </div>
        <div className={`card expense card-stagger-3`}>
          <div className="card-header">
            <span className="card-label">Total Expenses</span>
            <div className="card-icon">&#128178;</div>
          </div>
          <div className="card-value">{formatMoney(totalExpense)}</div>
          <div className="card-sub">{expenseTransactions.length} expense(s)</div>
        </div>
        <div className={`card card-stagger-4`}>
          <div className="card-header">
            <span className="card-label">Transactions</span>
            <div className="card-icon">&#128203;</div>
          </div>
          <div className="card-value">{count}</div>
          <div className="card-sub">All time</div>
        </div>
        <div className="card expense-card">
  <div className="card-header">
    <span className="card-label">Highest Expense</span>
    <div className="card-icon">🏆</div>
  </div>
  <div className="card-value">
    {highestExpense ? formatMoney(highestExpense[1]) : 'Rs. 0'}
  </div>
  <div className="card-sub">
    {highestExpense ? highestExpense[0] : 'No expenses yet'}
  </div>
</div>
      </div>

      <div className="section animate-fade-up" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
        <h3 className="section-title">Monthly Expense Summary</h3>
        <div className="summary-rows">
          {monthlyExpenses.labels.map((label, i) => {
            const value = monthlyExpenses.values[i];
            const pct = (value / maxMonthly) * 100;
            return (
              <div key={label} className="summary-item animate-fade-up" style={{ animationDelay: `${0.4 + i * 0.06}s`, animationFillMode: 'both' }}>
                <div className="label">{label}</div>
                <div className="grow-bar">
                  <span style={{ '--to': `${Math.min(pct, 100)}%`, background: 'var(--primary)' }}></span>
                </div>
                <div className="value">{formatMoney(value)}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="section animate-fade-up" style={{ animationDelay: '0.5s', animationFillMode: 'both' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
          <h3 className="section-title">Expense Category Summary</h3>
        </div>
        <div className="summary-rows">
          {categoryExpenses.map(([category, value]) => {
            const pct = (value / maxCategory) * 100;
            return (
              <div key={category} className="summary-item animate-fade-up" style={{ animationDelay: `${0.5 + categoryExpenses.indexOf([category, value]) * 0.06}s`, animationFillMode: 'both' }}>
                <div className="label">{category}</div>
                <div className="grow-bar">
                  <span style={{ '--to': `${Math.min(pct, 100)}%`, background: 'var(--primary)' }}></span>
                </div>
                <div className="value">{formatMoney(value)}</div>
              </div>
            );
          })}
          {categoryExpenses.length === 0 && (
            <div className="summary-item animate-fade-up">
              <div className="label">No expenses</div>
              <div className="value">Rs. 0</div>
            </div>
          )}
        </div>
      </div>

      <div className="section animate-fade-up" style={{ animationDelay: '0.6s', animationFillMode: 'both' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
          <h3 className="section-title">Recent Transactions</h3>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Type</th>
                <th>Category</th>
                <th>Date</th>
                <th>Amount</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((tx, idx) => (
                <tr key={tx.id} className="animate-fade-up" style={{ animationDelay: `${0.65 + idx * 0.04}s`, animationFillMode: 'both' }}>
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
                  <td>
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
              {recent.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>No transactions yet</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
