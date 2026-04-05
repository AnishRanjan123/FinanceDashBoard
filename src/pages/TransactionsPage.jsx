import React, { useState } from 'react';
import { Search, Filter, Download, ArrowUpDown, ChevronRight, AlertCircle, Plus, Trash2, Edit2, Wallet, LogIn, LogOut } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { format } from 'date-fns';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import AddTransactionModal from '../components/AddTransactionModal';
import TransactionTable from '../components/TransactionTable';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const TransactionsPage = () => {
    const { role, theme } = useFinance();
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="flex flex-col space-y-6">

            <div className={cn(
                "rounded-2xl transition-all duration-300",
                theme === 'dark' ? "bg-transparent" : "bg-white border border-slate-200"
            )}>
                <div className={cn(theme === 'dark' ? "p-0" : "p-6")}>
                    <TransactionTable showFull={true} />
                </div>
            </div>

            <AddTransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
};

export default TransactionsPage;
