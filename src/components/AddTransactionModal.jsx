import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Plus, AlertCircle } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { categories } from '../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const AddTransactionModal = ({ isOpen, onClose, transaction }) => {
  const { addTransaction, updateTransaction, theme } = useFinance();
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'Shopping',
    type: 'expense',
    date: new Date().toISOString().split('T')[0]
  });
  const [error, setError] = useState(false);

  useEffect(() => {
    if (transaction) {
      setFormData({
        description: transaction.description,
        amount: Math.abs(transaction.amount).toString(),
        category: transaction.category,
        type: transaction.type,
        date: transaction.date
      });
    } else {
      setFormData({
        description: '',
        amount: '',
        category: 'Shopping',
        type: 'expense',
        date: new Date().toISOString().split('T')[0]
      });
    }
    setError(false);
  }, [transaction, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.amount) {
      setError(true);
      return;
    }

    if (transaction) {
      updateTransaction(transaction.id, formData);
    } else {
      addTransaction(formData);
    }
    onClose();
  };

  if (!isOpen) return null;

  const modalContent = (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className={cn(
            "relative w-full max-w-lg rounded-3xl overflow-hidden border transition-all duration-500",
            theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
          )}
        >
          <div className={cn(
            "p-6 border-b flex justify-between items-center transition-colors",
            theme === 'dark' ? "bg-slate-950/80 border-slate-800" : "bg-slate-50/50 border-slate-100"
          )}>
            <h2 className={cn(
              "text-xl font-black tracking-tight",
              theme === 'dark' ? "text-white" : "text-slate-800"
            )}>
              {transaction ? 'Edit Transaction' : 'New Transaction'}
            </h2>
            <button 
              onClick={onClose}
              className={cn(
                "p-2 rounded-xl transition-all hover:rotate-90",
                theme === 'dark' ? "hover:bg-slate-800 text-slate-500 hover:text-white" : "hover:bg-slate-100 text-slate-400"
              )}
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">Description</label>
              <input 
                type="text" 
                required
                placeholder="e.g. Shopping at Amazon"
                className={cn(
                  "w-full px-4 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all text-sm tracking-tight",
                  theme === 'dark' 
                    ? "bg-slate-950/50 border-slate-800 text-white placeholder:text-slate-600" 
                    : "bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-400"
                )}
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">Amount ($)</label>
                <input 
                  type="number" 
                  required
                  step="0.01"
                  placeholder="0.00"
                  className={cn(
                    "w-full px-4 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all text-sm tracking-tight",
                    theme === 'dark' 
                      ? "bg-slate-950/50 border-slate-800 text-white placeholder:text-slate-600" 
                      : "bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-400"
                  )}
                  value={formData.amount}
                  onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">Date</label>
                <input 
                  type="date" 
                  required
                  className={cn(
                    "w-full px-4 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all text-sm tracking-tight",
                    theme === 'dark' 
                      ? "bg-slate-950/50 border-slate-800 text-white [color-scheme:dark]" 
                      : "bg-slate-50 border-slate-200 text-slate-800 [color-scheme:light]"
                  )}
                  value={formData.date}
                  onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">Category</label>
                <div className="relative">
                  <select 
                    className={cn(
                      "w-full px-4 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all appearance-none cursor-pointer text-sm tracking-tight",
                      theme === 'dark' 
                        ? "bg-slate-950/50 border-slate-800 text-white" 
                        : "bg-slate-50 border-slate-200 text-slate-800"
                    )}
                    value={formData.category}
                    onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  >
                    {categories.map(c => <option key={c} value={c} className="dark:bg-slate-900">{c}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">Type</label>
                <div className={cn(
                  "flex rounded-2xl p-1.5 transition-colors border",
                  theme === 'dark' ? "bg-slate-950/50 border-slate-800" : "bg-slate-100 border-slate-200"
                )}>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, type: 'income' }))}
                      className={cn(
                        "flex-1 py-2.5 rounded-xl text-[10px] uppercase tracking-[0.2em] font-black transition-all",
                        formData.type === 'income' 
                         ? (theme === 'dark' ? 'bg-slate-800 text-emerald-400' : 'bg-white text-emerald-600') 
                         : 'text-slate-400 dark:text-slate-600 hover:text-slate-500'
                      )}
                    >
                      Income
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, type: 'expense' }))}
                      className={cn(
                        "flex-1 py-2.5 rounded-xl text-[10px] uppercase tracking-[0.2em] font-black transition-all",
                        formData.type === 'expense' 
                         ? (theme === 'dark' ? 'bg-slate-800 text-rose-400' : 'bg-white text-rose-600') 
                         : 'text-slate-400 dark:text-slate-600 hover:text-slate-500'
                      )}
                    >
                      Expense
                    </button>
                </div>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 p-4 rounded-2xl text-[10px] font-black uppercase tracking-wider animate-shake">
                <AlertCircle size={16} />
                Information required
              </div>
            )}

            <button 
              type="submit"
              className={cn(
                "w-full mt-8 text-white font-black py-5 rounded-2xl transition-all active:scale-[0.98] flex items-center justify-center uppercase tracking-widest text-sm",
                theme === 'dark' 
                  ? "bg-primary-600 hover:bg-primary-500" 
                  : "bg-primary-600 hover:bg-primary-700"
              )}
            >
              {transaction ? 'Update Record' : 'Create Record'}
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
};

export default AddTransactionModal;
