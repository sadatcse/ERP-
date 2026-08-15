import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchDashboardStats } from '../../redux/slices/erpSlice';

export const ExecutiveDashboard = () => {
  const dispatch = useDispatch();
  const { stats } = useSelector((state) => state.erp);

  useEffect(() => {
    dispatch(fetchDashboardStats());
  }, [dispatch]);

  const s = stats?.stats || {
    totalEmployees: 48,
    totalBuyers: 6,
    totalSuppliers: 12,
    totalOrders: 18,
    todayProduction: 18500,
    monthlyProduction: 142000,
    inventoryValue: 168400,
    revenue: 480000,
    expenses: 195000,
    profit: 285000
  };

  return (
    <div className="space-y-6">
      {/* Top Welcome Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-bold text-2xl text-slate-900 dark:text-white">Executive Plant Overview</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Real-time Garment Production KPIs, Commercial Financials & Floor Performance</p>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            <i className="fa-solid fa-clock mr-1"></i> Shift A (Morning Line Active)
          </span>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Export Revenue Card */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Garment Export Revenue</span>
              <h3 className="font-extrabold text-2xl text-slate-900 dark:text-white mt-1">${(s.revenue || 0).toLocaleString()}</h3>
              <span className="text-xs font-semibold text-emerald-500 flex items-center mt-1">
                <i className="fa-solid fa-arrow-trend-up mr-1"></i> +14.2% vs last month
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-sky-500/10 text-sky-500 flex items-center justify-center text-xl">
              <i className="fa-solid fa-sack-dollar"></i>
            </div>
          </div>
        </div>

        {/* Daily Sewing Output */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Today's Sewing Output</span>
              <h3 className="font-extrabold text-2xl text-slate-900 dark:text-white mt-1">{(s.todayProduction || 0).toLocaleString()} Pcs</h3>
              <span className="text-xs font-semibold text-sky-500 flex items-center mt-1">
                <i className="fa-solid fa-industry mr-1"></i> Line #04 & #07 Running
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center text-xl">
              <i className="fa-solid fa-circle-nodes"></i>
            </div>
          </div>
        </div>

        {/* Active Export Orders */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Export Orders</span>
              <h3 className="font-extrabold text-2xl text-slate-900 dark:text-white mt-1">{s.totalOrders || 18} Orders</h3>
              <span className="text-xs font-semibold text-amber-500 flex items-center mt-1">
                <i className="fa-solid fa-box-archive mr-1"></i> {(s.monthlyProduction || 0).toLocaleString()} Pcs Total
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center text-xl">
              <i className="fa-solid fa-file-contract"></i>
            </div>
          </div>
        </div>

        {/* Factory Workforce */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Factory Workforce</span>
              <h3 className="font-extrabold text-2xl text-slate-900 dark:text-white mt-1">{s.totalEmployees || 48} Staff</h3>
              <span className="text-xs font-semibold text-emerald-500 flex items-center mt-1">
                <i className="fa-solid fa-user-check mr-1"></i> 96.8% Present Today
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-xl">
              <i className="fa-solid fa-user-group"></i>
            </div>
          </div>
        </div>

      </div>

      {/* Production & Financial Chart Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Sewing Line Output Visual Bar */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-base text-slate-900 dark:text-white">Floor Production Stages (Cut / Sew / Finish)</h4>
            <span className="text-xs text-slate-400">Target vs Actual</span>
          </div>

          <div className="space-y-4 pt-2">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">1. Cutting Floor Output</span>
                <span className="text-sky-500">25,000 Pcs (100% Target Met)</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
                <div className="bg-sky-500 h-full rounded-full w-[100%] transition-all"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">2. Sewing Lines Output</span>
                <span className="text-indigo-500">18,500 Pcs (74.0% In Assembly)</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
                <div className="bg-indigo-500 h-full rounded-full w-[74%] transition-all"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">3. Finishing & Packing</span>
                <span className="text-emerald-500">14,000 Pcs (56.0% Ready for Export)</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full w-[56%] transition-all"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">4. Quality Control (QC) Pass Rate</span>
                <span className="text-emerald-400">98.9% First-Time Pass Grade</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
                <div className="bg-emerald-400 h-full rounded-full w-[98.9%] transition-all"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Global Buyers Distribution */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-base text-slate-900 dark:text-white">Active Buyer Brands</h4>
            <i className="fa-solid fa-earth-americas text-slate-400"></i>
          </div>

          <div className="space-y-3 pt-2">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-red-500/10 text-red-500 font-bold flex items-center justify-center text-xs">H&M</div>
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-white">H&M Hennes & Mauritz</div>
                  <div className="text-[10px] text-slate-400">Sweden • LC 90 Days</div>
                </div>
              </div>
              <span className="text-xs font-bold text-sky-500">$480,000</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-500 font-bold flex items-center justify-center text-xs">ZARA</div>
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-white">Inditex / ZARA</div>
                  <div className="text-[10px] text-slate-400">Spain • LC 60 Days</div>
                </div>
              </div>
              <span className="text-xs font-bold text-indigo-500">$750,000</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 font-bold flex items-center justify-center text-xs">UNI</div>
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-white">Uniqlo Fast Retailing</div>
                  <div className="text-[10px] text-slate-400">Japan • LC 60 Days</div>
                </div>
              </div>
              <span className="text-xs font-bold text-amber-500">$320,000</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
