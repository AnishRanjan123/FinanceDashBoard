import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const SummaryCard = ({ title, amount, icon: Icon, color, trend }) => {
  const iconBgMap = {
    indigo: "bg-primary-600 dark:bg-primary-500 text-white",
    emerald: "bg-emerald-600 dark:bg-emerald-500 text-white",
    rose: "bg-rose-600 dark:bg-rose-500 text-white",
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="glass-card glass-card-hover p-6 flex flex-col justify-between"
    >
      <div className="flex justify-between items-start mb-6">
        <div className={cn("p-3.5 rounded-2xl", iconBgMap[color])}>
          <Icon size={24} />
        </div>
        
        {trend && (
          <div className={cn(
            "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-colors",
            trend > 0 
              ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" 
              : "bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400"
          )}>
            {trend > 0 ? '+' : ''}{trend}%
            <span className="font-medium text-slate-600 dark:text-slate-400 ml-1">vs last month</span>
          </div>
        )}
      </div>

      <div>
        <p className="text-xs font-bold text-slate-500 dark:text-slate-500 uppercase tracking-[0.1em] mb-2">{title}</p>
        <div className="flex items-baseline gap-1.5">
          <span className={cn(
            "text-3xl font-black leading-tight transition-colors",
            amount < 0 ? "text-rose-600 dark:text-rose-400" : "text-slate-950 dark:text-white"
          )}>
            ${Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          {amount < 0 && <span className="text-rose-600 dark:text-rose-400 font-black text-sm ml-1">DR</span>}
        </div>
      </div>
    </motion.div>
  );
};

export default SummaryCard;
