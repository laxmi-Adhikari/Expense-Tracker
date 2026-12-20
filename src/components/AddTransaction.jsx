import { useState } from 'react';

const INCOME_CATEGORIES = ['Salary', 'Business', 'Freelance', 'Gift', 'Other'];
const EXPENSE_CATEGORIES = ['Food', 'Transportation', 'Shopping', 'Education', 'Health', 'Entertainment', 'Bills', 'Other'];

export default function AddTransaction({ type, transaction, onSave, onClose }) {
  const [form, setForm] = useState({
    title: transaction ? transaction.title : '',
    amount: transaction ? String(transaction.amount || '') : '',
    category: transaction ? transaction.category : (type === 'income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0]),
    date: transaction ? transaction.date : new Date().toISOString().split('T')[0],
  });

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  const isEditing = !!transaction;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, amount: Number(form.amount) });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: type === 'income' ? '#15803d' : 'var(--danger)' }}>
              {type === 'income' ? (
                <g><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></g>
              ) : (
                <g><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></g>
              )}
            </svg>
            {isEditing ? 'Edit Transaction' : `Add ${type.charAt(0).toUpperCase() + type.slice(1)}`}
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Title</label>
                <input
                  className="form-control"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Monthly Salary"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Amount (Rs.)</label>
                <input
                  className="form-control"
                  name="amount"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.amount}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-control" name="category" value={form.category} onChange={handleChange}>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input className="form-control" name="date" type="date" value={form.date} onChange={handleChange} required />
              </div>
            </div>
            <p className="form-hint">Currency: Nepalese Rupees (Rs.)</p>
            <div className="modal-footer">
              <button type="button" className="btn-outline btn-sm" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className={`btn btn-success`}>
                {isEditing ? 'Save Changes' : 'Add Transaction'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
