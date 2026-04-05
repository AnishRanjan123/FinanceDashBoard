import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useFinance } from '../context/FinanceContext';
import { Menu, X } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Layout = () => {
  const { theme, isSidebarOpen, toggleSidebar, setIsSidebarOpen } = useFinance();
  const location = useLocation();

  const getHeaderContent = () => {
    switch (location.pathname) {
      case '/transactions':
        return { 
          title: 'All Transactions', 
          subtitle: 'Manage and filter your transaction history.' 
        };
      case '/analytics':
        return { 
          title: 'Advanced Analytics', 
          subtitle: 'Deep dive into your financial patterns and trends.' 
        };
      case '/settings':
        return { 
          title: 'Settings', 
          subtitle: 'Manage your account preferences and personal information.' 
        };
      case '/':
      default:
        return { 
          title: 'Financial Overview', 
          subtitle: 'Monitor your financial health and transactions.' 
        };
    }
  };

  const { title, subtitle } = getHeaderContent();

  return (
    <div className={cn(
      "flex min-h-screen transition-colors duration-300",
      theme === 'dark' ? "bg-slate-900" : "bg-slate-50"
    )}>
      {/* Sidebar - Responsive */}
      <Sidebar />
      
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      
      {/* Main Content Area */}
      <main className="flex-1 lg:ml-64 min-h-screen flex flex-col">
        {/* Mobile Mini Header */}
        <div className={cn(
          "lg:hidden flex items-center justify-between p-4 sticky top-0 z-30 transition-colors duration-300",
          theme === 'dark' ? "bg-slate-900/80 backdrop-blur-md" : "bg-white/80 backdrop-blur-md border-b border-slate-100"
        )}>
          <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400">
             <div className="bg-primary-600 dark:bg-primary-500 p-1.5 rounded-lg text-white">
                <Menu size={18} />
             </div>
             <span className="font-bold text-lg tracking-tight text-slate-800 dark:text-white">FinanceHub</span>
          </div>
          
          <button 
            onClick={toggleSidebar}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
          >
            <Menu size={24} />
          </button>
        </div>

        <div className="flex-1 p-4 md:p-8 pt-6 lg:pt-8">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-950 dark:text-white tracking-tight">{title}</h1>
              {subtitle && <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 mt-1">{subtitle}</p>}
            </div>
            
            <div className="flex items-center gap-4 bg-slate-100/50 dark:bg-slate-800/30 p-3 rounded-2xl md:bg-transparent md:p-0">
               <div className="text-left md:text-right flex-1 md:flex-none">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 tracking-tight">Today, {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Welcome back, Anish!</p>
               </div>
               <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-700 dark:text-primary-400 font-bold border border-primary-200 dark:border-primary-800/50 flex-shrink-0">
                  AS
               </div>
            </div>
          </header>

          {/* Dynamic Route Content */}
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
