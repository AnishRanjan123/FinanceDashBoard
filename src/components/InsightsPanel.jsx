import React from 'react';
import { 
  Zap, 
  TrendingUp, 
  AlertTriangle, 
  Target,
  ArrowRight
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Link } from 'react-router-dom';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const InsightsPanel = () => {
  const { allTransactions, stats, theme } = useFinance();

  const insights = React.useMemo(() => {
    const expenseTransactions = allTransactions.filter(t => t.type === 'expense');
    
    // 1. Highest Spending Category
    const categories = {};
    expenseTransactions.forEach(t => {
      categories[t.category] = (categories[t.category] || 0) + t.amount;
    });
    
    const topCategory = Object.entries(categories).sort((a, b) => b[1] - a[1])[0];

    // 2. Savings Rate
    const savingsRate = stats.totalIncome > 0 
      ? ((stats.totalIncome - stats.totalExpenses) / stats.totalIncome * 100).toFixed(1)
      : 0;

    // 3. Observations
    const latestExpense = [...expenseTransactions].sort((a,b) => new Date(b.date) - new Date(a.date))[0];
    const avgExpense = stats.totalExpenses / (expenseTransactions.length || 1);

    return {
      topCategory: topCategory ? { name: topCategory[0], amount: topCategory[1] } : null,
      savingsRate,
      recentAlert: latestExpense && latestExpense.amount > avgExpense * 1.5 
        ? `High spending alert: ${latestExpense.description}` 
        : null
    };
  }, [allTransactions, stats]);

  return (
    <div className="space-y-6 transition-colors duration-300">
      <h3 className="text-xl font-black text-slate-950 dark:text-white px-1">Smart Insights</h3>
      
      {/* Highest Spending */}
      <div className={cn(
        "glass-card glass-card-hover p-6 border transition-all duration-300",
        theme === 'dark' 
          ? "bg-gradient-to-br from-slate-800 to-rose-950/20 border-rose-900/30" 
          : "bg-gradient-to-br from-white to-rose-50/30 border-rose-100"
      )}>
        <div className="flex items-start justify-between mb-4">
          <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-3 border border-slate-200 dark:border-slate-700 rounded-xl transition-colors text-rose-600 dark:text-rose-400">
            <Zap size={20} fill="currentColor" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">Peak Spending</span>
        </div>
        <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5">Top Category</p>
        <p className="text-2xl font-black text-slate-950 dark:text-white leading-tight">
          {insights.topCategory ? insights.topCategory.name : 'N/A'}
        </p>
        <div className="mt-6 flex items-center justify-between text-sm">
          <span className="text-slate-500 dark:text-slate-400 font-medium">Total Spent</span>
          <span className="font-extrabold text-rose-600 dark:text-rose-400">${insights.topCategory?.amount.toLocaleString()}</span>
        </div>
      </div>

      {/* Savings Rate */}
      <div className={cn(
        "glass-card glass-card-hover p-6 border transition-all duration-300",
        theme === 'dark' 
          ? "bg-gradient-to-br from-slate-800 to-emerald-950/20 border-emerald-900/30" 
          : "bg-gradient-to-br from-white to-emerald-50/30 border-emerald-100"
      )}>
        <div className="flex items-start justify-between mb-4">
          <div className="bg-emerald-100 dark:bg-emerald-500/20 p-2.5 rounded-xl text-emerald-600 dark:text-emerald-400">
            <Target size={20} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">Efficiency</span>
        </div>
        <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5">Savings Rate</p>
        <p className="text-2xl font-black text-slate-950 dark:text-white leading-tight">
          {insights.savingsRate}%
        </p>
        <div className="mt-6 w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-emerald-500 dark:bg-emerald-400 h-full rounded-full transition-all duration-1000 ease-out" 
            style={{ width: `${Math.max(0, Math.min(100, insights.savingsRate))}%` }}
          />
        </div>
      </div>

      {/* Observations */}
      <div className={cn(
        "glass-card p-6 border transition-all duration-300",
        theme === 'dark' ? "bg-amber-900/10 border-amber-900/30" : "bg-amber-50/10 border-amber-100"
      )}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-700 dark:text-primary-400 font-bold border border-primary-200 dark:border-primary-800/50">
            <AlertTriangle size={20} />
          </div>
          <span className="text-sm font-bold text-slate-950 dark:text-slate-200">Recent Observation</span>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic font-medium">
          {insights.recentAlert || "Your spending pattern seems stable this month. Keep it up!"}
        </p>
        <Link to="/analytics" className="mt-6 flex items-center gap-2 text-xs font-black text-primary-600 dark:text-primary-400 group uppercase tracking-widest">
          Detailed Analytics
          <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

export default InsightsPanel;
