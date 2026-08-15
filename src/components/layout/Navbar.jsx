import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { seedDatabaseApi } from '../../services/api';
import { fetchCollectionData, setActiveModule } from '../../redux/slices/erpSlice';

export const Navbar = ({ onToggleSidebar, onToggleTheme, isDark, onLogout }) => {
  const dispatch = useDispatch();
  const { user, socketConnected, notifications } = useSelector((state) => state.erp);
  const [showNotifs, setShowNotifs] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSeedData = async () => {
    try {
      await seedDatabaseApi();
      dispatch(fetchCollectionData('employees'));
      dispatch(fetchCollectionData('products'));
      dispatch(fetchCollectionData('productionOrders'));
      alert('✅ Database seeded successfully via Express API!');
    } catch (err) {
      alert(`Seeding error: ${err.message}`);
    }
  };

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 lg:px-6 shadow-sm z-20 transition-colors">
      <div className="flex items-center space-x-4">
        <button onClick={onToggleSidebar} className="lg:hidden text-slate-600 dark:text-slate-300 hover:text-brand-500 text-xl focus:outline-none">
          <i className="fa-solid fa-bars"></i>
        </button>

        {/* Global Live Search */}
        <div className="relative hidden sm:block w-72 lg:w-96">
          <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search styles, orders, buyers, POs, workers..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
          />
        </div>
      </div>

      <div className="flex items-center space-x-3">
        {/* MongoDB & Real-Time Sync Status Badge */}
        <div className="hidden md:flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>{socketConnected ? 'MongoDB Live Sync' : 'MongoDB Active'}</span>
        </div>

        {/* Seed Database Action */}
        <button onClick={handleSeedData} title="Seed Demo MongoDB Data" className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 transition flex items-center space-x-1">
          <i className="fa-solid fa-database"></i>
          <span className="hidden sm:inline">Seed MongoDB</span>
        </button>

        {/* Theme Switcher */}
        <button onClick={onToggleTheme} className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 transition">
          {isDark ? <i className="fa-solid fa-sun text-amber-400"></i> : <i className="fa-solid fa-moon"></i>}
        </button>

        {/* Notifications Center */}
        <div className="relative">
          <button onClick={() => setShowNotifs(!showNotifs)} className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 transition relative">
            <i className="fa-solid fa-bell"></i>
            {notifications.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white font-bold text-[10px] rounded-full flex items-center justify-center">
                {notifications.length}
              </span>
            )}
          </button>

          {showNotifs && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                <h4 className="font-bold text-sm text-slate-800 dark:text-white">Real-Time Notifications</h4>
                <span className="text-xs text-sky-500 font-semibold cursor-pointer">Clear</span>
              </div>
              <div className="space-y-2 text-xs max-h-60 overflow-y-auto">
                {notifications.map((n) => (
                  <div key={n.id} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/50">
                    <div className="font-semibold text-sky-500">{n.title}</div>
                    <div className="text-slate-600 dark:text-slate-400 mt-0.5">{n.message}</div>
                    <div className="text-[10px] text-slate-400 mt-1">{n.time}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Badge & Logout */}
        <div className="flex items-center space-x-3 border-l border-slate-200 dark:border-slate-800 pl-3">
          <div className="w-8 h-8 rounded-full bg-sky-600 text-white font-bold flex items-center justify-center text-xs shadow-md">
            {user?.name ? user.name.split(' ').map(n => n[0]).join('').substring(0,2) : 'AK'}
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-xs font-semibold text-slate-800 dark:text-white leading-tight">{user?.name || 'Apon Khan'}</div>
            <div className="text-[10px] text-slate-400 leading-tight">{user?.role || 'Super Admin'}</div>
          </div>
          {onLogout && (
            <button
              onClick={onLogout}
              title="Sign Out"
              className="p-2 text-slate-400 hover:text-rose-500 transition text-sm ml-1"
            >
              <i className="fa-solid fa-right-from-bracket"></i>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
