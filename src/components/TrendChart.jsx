import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { useFinance } from '../context/FinanceContext';
import { format, parseISO, subDays, eachDayOfInterval } from 'date-fns';

const TrendChart = () => {
  const { allTransactions, theme } = useFinance();

  // Generate data for the last 30 days
  const data = React.useMemo(() => {
    const end = new Date();
    const start = subDays(end, 29);
    const interval = eachDayOfInterval({ start, end });

    let runningBalance = 0;
    
    // Sort transactions by date
    const sortedTransactions = [...allTransactions].sort((a, b) => new Date(a.date) - new Date(b.date));

    return interval.map(day => {
      const dateStr = format(day, 'yyyy-MM-dd');
      const dayTransactions = sortedTransactions.filter(t => t.date === dateStr);
      
      const dayNet = dayTransactions.reduce((acc, t) => 
        t.type === 'income' ? acc + t.amount : acc - t.amount, 0
      );
      
      runningBalance += dayNet;

      return {
        date: format(day, 'MMM dd'),
        balance: runningBalance,
      };
    });
  }, [allTransactions]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-4 border border-slate-200 dark:border-slate-700 rounded-xl transition-colors">
          <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">{label}</p>
          <p className="text-xl font-black text-primary-600 dark:text-primary-400">
            ${payload[0].value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
        </div>
      );
    }
    return null;
  };

  const chartTheme = {
    grid: theme === 'dark' ? '#334155' : '#e2e8f0',
    text: theme === 'dark' ? '#64748b' : '#475569',
    primary: theme === 'dark' ? '#60a5fa' : '#3b82f6',
  };

  return (
    <div className="w-full h-80 transition-opacity duration-500">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={chartTheme.primary} stopOpacity={0.5}/>
              <stop offset="95%" stopColor={chartTheme.primary} stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartTheme.grid} />
          <XAxis 
            dataKey="date" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 10, fill: chartTheme.text }}
            dy={10}
            interval={5}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 10, fill: chartTheme.text }}
            tickFormatter={(value) => `$${value}`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: chartTheme.primary, strokeWidth: 2, strokeDasharray: '5 5' }} />
          <Area 
            type="monotone" 
            dataKey="balance" 
            stroke={chartTheme.primary} 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorBalance)" 
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrendChart;
