import React from 'react';
import SummaryCard from './SummaryCard';
import TrendChart from './TrendChart';
import CategoryChart from './CategoryChart';
import TransactionTable from './TransactionTable';
import InsightsPanel from './InsightsPanel';
import { useFinance } from '../context/FinanceContext';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Dashboard = () => {
  const { stats, theme } = useFinance();

  return (
    <div className="space-y-8">
      {/* Summary Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <SummaryCard 
          title="Total Balance" 
          amount={stats.totalBalance} 
          icon={Wallet}
          color="indigo"
          trend={+2.5}
        />
        <SummaryCard 
          title="Monthly Income" 
          amount={stats.totalIncome} 
          icon={TrendingUp}
          color="emerald"
          trend={+12.3}
        />
        <SummaryCard 
          title="Monthly Expenses" 
          amount={stats.totalExpenses} 
          icon={TrendingDown}
          color="rose"
          trend={-4.1}
        />
      </section>

      {/* Main Stats Charts */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <div className={cn(
          "lg:col-span-2 glass-card p-6 min-h-[400px] transition-all duration-500",
          theme === 'dark' ? "bg-slate-900/40 border-slate-800/50" : "bg-white border-slate-200"
        )}>
          <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-6 flex items-center gap-2">
            Balance Trend
            <span className={cn(
              "text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-widest",
              theme === 'dark' ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-700"
            )}>Last 30 Days</span>
          </h3>
          <TrendChart />
        </div>
        
        <div className={cn(
          "lg:col-span-1 glass-card p-6 min-h-[400px] transition-all duration-500",
          theme === 'dark' ? "bg-slate-900/40 border-slate-800/50" : "bg-white border-slate-200"
        )}>
          <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-6">Spending Categories</h3>
          <CategoryChart />
        </div>
      </section>

      {/* Transactions & Insights */}
      <section className="grid grid-cols-1 xl:grid-cols-4 gap-6 md:gap-8 pb-10">
        <div className="xl:col-span-3 space-y-6">
          <TransactionTable />
        </div>
        <div className="xl:col-span-1">
          <InsightsPanel />
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
