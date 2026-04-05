import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  MoreVertical, 
  ArrowUpRight, 
  ArrowDownLeft,
  Trash2,
  Edit2
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { categories } from '../data/mockData';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import AddTransactionModal from './AddTransactionModal';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const TransactionTable = () => {
  const { 
    transactions, 
    role, 
    filters, 
    setFilters, 
    deleteTransaction,
    theme
  } = useFinance();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  return (
    <div className={cn(
      "glass-card glass-card-hover overflow-hidden flex flex-col h-full transition-all duration-500",
      theme === 'dark' ? "bg-slate-900/40 border-slate-800/50" : "bg-white border-slate-200"
    )}>
      <div className="p-6 border-b border-slate-100 dark:border-slate-700/50">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="text-xl font-black text-slate-950 dark:text-white">Recent Transactions</h3>
          
          {role === 'admin' && (
            <button 
              onClick={handleAdd}
              className="flex items-center gap-2 bg-primary-600 dark:bg-primary-500 text-white px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-primary-700 dark:hover:bg-primary-600 transition-all active:scale-95"
            >
              <Plus size={18} />
              Add Transaction
            </button>
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 group-focus-within:text-primary-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search description..."
              className={cn(
                "w-full pl-10 pr-4 py-2.5 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500",
                theme === 'dark' ? "bg-slate-700/50 border-slate-700 text-white" : "bg-slate-50 border-slate-200 text-slate-900"
              )}
              value={filters.search}
              onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
            />
          </div>

          <select 
            className={cn(
              "px-4 py-2.5 border rounded-xl text-sm transition-all appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500",
              theme === 'dark' ? "bg-slate-700/50 border-slate-700 text-white" : "bg-slate-50 border-slate-200 text-slate-900"
            )}
            value={filters.category}
            onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
          >
            <option value="All">All Categories</option>
            {categories.map(c => <option key={c} value={c} className="dark:bg-slate-800">{c}</option>)}
          </select>

          <select 
            className={cn(
              "px-4 py-2.5 border rounded-xl text-sm transition-all appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500",
              theme === 'dark' ? "bg-slate-700/50 border-slate-700 text-white" : "bg-slate-50 border-slate-200 text-slate-900"
            )}
            value={filters.type}
            onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
          >
            <option value="All">All Types</option>
            <option value="income" className="dark:bg-slate-800">Income</option>
            <option value="expense" className="dark:bg-slate-800">Expense</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className={cn(
              "text-[10px] uppercase tracking-[0.2em] font-black transition-colors border-b",
              theme === 'dark' ? "bg-slate-800/40 text-slate-500 border-slate-700/50" : "bg-slate-50/50 text-slate-400 border-slate-100"
            )}>
              <th className="px-6 py-5">Transaction</th>
              <th className="px-6 py-5">Date</th>
              <th className="px-6 py-5">Category</th>
              <th className="px-6 py-5">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-none">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={role === 'admin' ? 5 : 4} className="px-6 py-12 text-center text-slate-400 dark:text-slate-500">
                  <div className="flex flex-col items-center gap-2">
                    <Filter size={32} className="opacity-20" />
                    <p>No transactions found matching your filters</p>
                  </div>
                </td>
              </tr>
            ) : (
              transactions.map((t) => (
                <tr key={t.id} className={cn(
                  "border-b transition-all group",
                  theme === 'dark' 
                    ? "hover:bg-slate-800/40 border-slate-700/50" 
                    : "hover:bg-slate-50/80 border-slate-100"
                )}>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "p-2 rounded-xl transition-colors",
                        t.type === 'income' 
                          ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" 
                          : "bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400"
                      )}>
                        {t.type === 'income' ? <ArrowDownLeft size={18} strokeWidth={2.5} /> : <ArrowUpRight size={18} strokeWidth={2.5} />}
                      </div>
                      <span className="font-bold text-slate-700 dark:text-white text-sm tracking-tight line-clamp-1">{t.description}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm font-medium text-slate-400 dark:text-slate-500 whitespace-nowrap">{t.date}</td>
                  <td className="px-6 py-5">
                    <span className={cn(
                      "px-2.5 py-1 rounded-lg text-[9px] uppercase font-black tracking-widest transition-colors",
                      theme === 'dark' ? "bg-slate-950/60 text-slate-500 border border-slate-800/50" : "bg-slate-100 text-slate-600"
                    )}>
                      {t.category}
                    </span>
                  </td>
                  <td className={cn(
                    "px-6 py-5 font-black text-base transition-colors tabular-nums",
                    t.type === 'income' ? "text-emerald-500 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
                  )}>
                    {t.type === 'income' ? '+' : '-'}${Math.abs(t.amount).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        transaction={editingTransaction}
      />
    </div>
  );
};

export default TransactionTable;
