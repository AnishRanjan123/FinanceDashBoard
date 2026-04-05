import React, { useMemo } from 'react';
import { 
  BarChart, Bar, 
  XAxis, YAxis, 
  CartesianGrid, Tooltip, 
  Legend, ResponsiveContainer, 
  PieChart, Pie, Cell, 
  AreaChart, Area 
} from 'recharts';
import { useFinance } from '../context/FinanceContext';
import { TrendingUp, TrendingDown, DollarSign, PieChart as PieChartIcon, Activity } from 'lucide-react';
import { format, subMonths, isSameMonth } from 'date-fns';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const AnalyticsPage = () => {
  const { allTransactions, stats, theme } = useFinance();

  // Monthly Comparison Data
  const monthlyData = useMemo(() => {
    const last6Months = Array.from({ length: 6 }, (_, i) => subMonths(new Date(), i)).reverse();
    
    return last6Months.map(month => {
      const monthStr = format(month, 'MMM yy');
      const monthTransactions = allTransactions.filter(t => isSameMonth(new Date(t.date), month));
      
      const income = monthTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
      
      const expense = monthTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
        
      return { name: monthStr, income, expense };
    });
  }, [allTransactions]);

  // Category Breakdown Data
  const categoryData = useMemo(() => {
    const expenseTransactions = allTransactions.filter(t => t.type === 'expense');
    const categories = [...new Set(expenseTransactions.map(t => t.category))];
    
    return categories.map(cat => {
      const amount = expenseTransactions
        .filter(t => t.category === cat)
        .reduce((sum, t) => sum + t.amount, 0);
      return { name: cat, value: amount };
    }).sort((a, b) => b.value - a.value);
  }, [allTransactions]);

  const COLORS = ['#3b82f6', '#10b981', '#f43f5e', '#f59e0b', '#8b5cf6', '#06b6d4'];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className={cn(
          "p-4 border rounded-xl transition-all duration-300",
          theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"
        )}>
          <p className={cn(
            "text-sm font-bold mb-2",
            theme === 'dark' ? "text-white" : "text-slate-800"
          )}>{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-xs font-semibold" style={{ color: entry.color }}>
              {entry.name}: ${entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const chartTheme = {
    grid: theme === 'dark' ? '#334155' : '#f1f5f9',
    text: theme === 'dark' ? '#94a3b8' : '#64748b',
  };

  return (
    <div className="flex flex-col gap-8 transition-colors duration-300">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Avg Monthly Income', value: stats.totalIncome / 12, icon: TrendingUp, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
          { label: 'Avg Monthly Expense', value: stats.totalExpenses / 12, icon: TrendingDown, color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-500/10' },
          { label: 'Savings Rate', value: (stats.totalIncome > 0 ? ((stats.totalIncome - stats.totalExpenses) / stats.totalIncome * 100).toFixed(1) : 0) + '%', icon: Activity, color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-50 dark:bg-indigo-500/10' },
          { label: 'Highest Expense Cat', value: categoryData[0]?.name || 'N/A', icon: PieChartIcon, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-500/10' },
        ].map((kpi, i) => (
          <div key={i} className={cn(
            "p-6 border rounded-2xl transition-all duration-300",
            theme === 'dark' ? "border-slate-800 bg-slate-900/40" : "border-slate-200 bg-white"
          )}>
            <div className={`w-12 h-12 ${kpi.bg} ${kpi.color} rounded-xl flex items-center justify-center mb-4 transition-colors`}>
              <kpi.icon size={24} />
            </div>
            <p className="text-slate-500 dark:text-slate-500 text-xs font-bold uppercase tracking-widest">{kpi.label}</p>
            <h3 className={cn(
              "text-xl font-bold mt-1",
              theme === 'dark' ? "text-white" : "text-slate-800"
            )}>
              {typeof kpi.value === 'number' ? `$${kpi.value.toLocaleString(undefined, { maximumFractionDigits: 0 })}` : kpi.value}
            </h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Monthly Bar Chart */}
        <div className="glass-card glass-card-hover p-8 border border-slate-200 dark:border-slate-700/50 min-h-[400px]">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">Income vs Expenses Comparison</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartTheme.grid} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: chartTheme.text }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: chartTheme.text }} />
                <Tooltip 
                  content={<CustomTooltip />} 
                  cursor={{ fill: theme === 'dark' ? 'rgba(59, 130, 246, 0.7)' : 'rgba(59, 130, 246, 0.5)' }} 
                />
                <Legend iconType="circle" />
                <Bar dataKey="income" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Income" minPointSize={5} fillOpacity={1} />
                <Bar dataKey="expense" fill="#f43f5e" radius={[4, 4, 0, 0]} name="Expenses" minPointSize={5} fillOpacity={1} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="glass-card glass-card-hover p-8 border border-slate-200 dark:border-slate-700/50 min-h-[400px]">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">Spending Breakdown</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
