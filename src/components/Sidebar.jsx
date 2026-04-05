import { 
  LayoutDashboard, 
  Receipt, 
  PieChart, 
  Settings, 
  LogOut, 
  UserCircle2,
  ShieldCheck,
  Eye,
  Sun,
  Moon,
  X
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Sidebar = () => {
  const { role, setRole, theme, toggleTheme, isSidebarOpen, setIsSidebarOpen } = useFinance();

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Receipt, label: 'Transactions', path: '/transactions' },
    { icon: PieChart, label: 'Analytics', path: '/analytics' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className={cn(
      "w-64 h-screen bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col fixed left-0 top-0 overflow-y-auto z-50 transition-all duration-300 ease-in-out lg:translate-x-0",
      isSidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
    )}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-10 px-2">
          <div className="flex items-center gap-3 text-primary-600 dark:text-primary-400">
            <div className="bg-primary-600 dark:bg-primary-500 p-2 rounded-xl text-white">
              <ShieldCheck size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800 dark:text-white">FinanceHub</span>
          </div>

          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="space-y-1.5">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) => cn(
                "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all transition-colors duration-200",
                isActive 
                  ? "bg-primary-600 text-white dark:bg-primary-500" 
                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50"
              )}
            >
              <item.icon size={20} />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-slate-100 dark:border-slate-700/50">
        <button 
          onClick={toggleTheme}
          className={cn(
            "w-full flex items-center justify-between gap-3 px-4 py-2.5 mb-4 rounded-xl text-sm font-semibold transition-all transition-colors duration-200",
            theme === 'dark' 
              ? "text-slate-400 hover:text-white hover:bg-slate-700/50" 
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
          )}
        >
          <div className="flex items-center gap-3">
             {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
             <span>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
          </div>
          <div className={cn(
            "w-8 h-4 rounded-full relative transition-colors",
            theme === 'dark' ? "bg-primary-500" : "bg-slate-300"
          )}>
            <div className={cn(
              "absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform",
              theme === 'dark' ? "translate-x-4" : "translate-x-0"
            )} />
          </div>
        </button>

        <div className={cn(
          "rounded-xl p-4 mb-4 transition-colors duration-300",
          theme === 'dark' ? "bg-slate-700/30" : "bg-slate-50"
        )}>
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-slate-200 dark:bg-slate-600 p-1.5 rounded-full">
              <UserCircle2 size={18} className="text-slate-600 dark:text-slate-300" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">Anish</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider">{role}</p>
            </div>
          </div>
          
          <div className={cn(
            "flex p-1 rounded-lg border transition-all duration-300",
            theme === 'dark' ? "bg-slate-800/50 border-slate-700/50" : "bg-white border-slate-200"
          )}>
            <button 
              onClick={() => setRole('viewer')}
              className={cn(
                "flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-[11px] font-medium transition-all",
                role === 'viewer' ? "bg-primary-600 text-white" : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50"
              )}
            >
              <Eye size={12} />
              Viewer
            </button>
            <button 
              onClick={() => setRole('admin')}
              className={cn(
                "flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-[11px] font-medium transition-all",
                role === 'admin' ? "bg-primary-600 text-white" : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50"
              )}
            >
              <ShieldCheck size={12} />
              Admin
            </button>
          </div>
        </div>

        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors">
          <LogOut size={20} />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
