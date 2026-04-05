import React, { useState } from 'react';
import { 
  User, 
  Bell, 
  Shield, 
  Moon, 
  Globe, 
  CreditCard, 
  Mail, 
  ChevronRight,
  Camera,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const SettingsPage = () => {
    const { role, theme, toggleTheme } = useFinance();
    const [notifications, setNotifications] = useState({
      email: true,
      push: false,
      sms: true,
      promotions: false
    });

    const toggleNotification = (key) => {
      setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="flex flex-col gap-8 max-w-4xl mx-auto mb-20 transition-colors duration-300">

            {/* Profile Section */}
            <div className="glass-card overflow-hidden bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50">
              <div className="bg-gradient-to-r from-primary-600 to-indigo-600 h-32 relative">
                  <div className="absolute -bottom-12 left-8 group">
                      <div className="w-24 h-24 rounded-2xl bg-white dark:bg-slate-800 p-1 border-4 border-white dark:border-slate-800 relative overflow-hidden transition-colors">
                          <img 
                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Anish" 
                            alt="avatar" 
                            className="bg-primary-50 dark:bg-primary-900/30 rounded-xl"
                          />
                          <button className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <Camera className="text-white" size={20} />
                          </button>
                      </div>
                  </div>
              </div>
              <div className="pt-16 pb-8 px-8 flex justify-between items-end">
                  <div>
                      <h3 className="text-2xl font-black text-slate-800 dark:text-white">Anish</h3>
                  </div>
                  <button className="flex items-center gap-2 bg-primary-600 dark:bg-primary-500 text-white px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-primary-700 dark:hover:bg-primary-600 transition-all active:scale-95">
                      Edit Profile
                  </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Navigation Sidebar-ish inside settings */}
                <div className="space-y-1.5">
                    {[
                        { icon: User, label: 'Profile Settings', active: true },
                        { icon: Bell, label: 'Notifications', active: false },
                        { icon: Shield, label: 'Security & Privacy', active: false },
                        { icon: Globe, label: 'Language & Region', active: false },
                        { icon: CreditCard, label: 'Billing Details', active: false },
                    ].map((item, i) => (
                        <button 
                          key={i}
                          className={cn(
                            "w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all group",
                            item.active 
                              ? "bg-primary-50 dark:bg-primary-500/10 text-primary-700 dark:text-primary-400" 
                              : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200"
                          )}
                        >
                            <div className="flex items-center gap-3">
                                <item.icon size={18} className={cn(item.active ? "text-primary-600 dark:text-primary-400" : "text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300")} />
                                {item.label}
                            </div>
                            <ChevronRight size={14} className={cn("transition-transform", item.active ? "translate-x-0" : "opacity-0 group-hover:opacity-100")} />
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="md:col-span-2 space-y-8">
                    {/* Appearance Section */}
                    <div className="glass-card p-6 border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-slate-800/50">
                        <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                            <Moon size={16} className="text-slate-400" />
                            Appearance
                        </h4>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Dark Mode</p>
                                <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">Switch between light and dark themes.</p>
                            </div>
                            <button 
                              onClick={toggleTheme}
                              className={cn(
                                "w-12 h-6 rounded-full transition-colors relative",
                                theme === 'dark' ? "bg-primary-600" : "bg-slate-200 dark:bg-slate-700"
                              )}
                            >
                                <div className={cn(
                                  "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform",
                                  theme === 'dark' ? "translate-x-7" : "translate-x-1"
                                )} />
                            </button>
                        </div>
                    </div>

                    {/* Role Warning */}
                    {role !== 'admin' && (
                        <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-xl p-5 flex gap-4 text-amber-800 dark:text-amber-400">
                            <AlertTriangle className="shrink-0" />
                            <div>
                                <p className="text-sm font-bold">Limited Access</p>
                                <p className="text-xs mt-1.5 leading-relaxed opacity-80">You are currently viewing as a **Viewer**. Some security and account settings are disabled until an administrator grants further permissions.</p>
                            </div>
                        </div>
                    )}

                    {/* Email Settings */}
                    <div className="glass-card p-6 border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-slate-800/50 transition-colors">
                        <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                            <Mail size={16} className="text-slate-400" />
                            Email Preferences
                        </h4>
                        <div className="space-y-6">
                            {[
                                { key: 'email', label: 'General Notifications', desc: 'Receive updates on your account activity and security alerts.' },
                                { key: 'push', label: 'Push Notifications', desc: 'Get instant alerts about new transactions on your connected devices.' },
                                { key: 'promotions', label: 'Marketing Emails', desc: 'Special offers, tips, and financial insights delivered to your inbox.' },
                            ].map((item) => (
                                <div key={item.key} className="flex items-center justify-between group">
                                    <div className="max-w-[75%]">
                                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{item.label}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">{item.desc}</p>
                                    </div>
                                    <button 
                                      onClick={() => toggleNotification(item.key)}
                                      className={cn(
                                        "w-10 h-5 rounded-full transition-colors relative",
                                        notifications[item.key] ? "bg-primary-600" : "bg-slate-200 dark:bg-slate-700"
                                      )}
                                    >
                                        <div className={cn(
                                          "absolute top-1 w-3 h-3 bg-white rounded-full transition-transform",
                                          notifications[item.key] ? "translate-x-6" : "translate-x-1"
                                        )} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Security Mockup */}
                    <div className="glass-card p-6 border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-slate-800/50 transition-colors">
                        <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                            <Shield size={16} className="text-slate-400" />
                            Account Security
                        </h4>
                        
                        <div className="space-y-6">
                            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-transparent dark:border-slate-700/50 transition-all">
                                <div className="flex items-center gap-4">
                                    <div className="bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 p-2.5 rounded-xl">
                                        <CheckCircle2 size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Two-Factor Authentication</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-500 mt-0.5">Enabled via authenticator app</p>
                                    </div>
                                </div>
                                <button className="text-xs font-black text-primary-600 dark:text-primary-400 hover:underline uppercase tracking-wider">Manage</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
