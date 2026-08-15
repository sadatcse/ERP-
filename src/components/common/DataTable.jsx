import React, { useState } from 'react';
import * as XLSX from 'xlsx';

export const DataTable = ({ title, icon, records = [], columns = [], onAdd, onEdit, onDelete, onRefresh }) => {
  const [search, setSearch] = useState('');

  const filteredRecords = records.filter(rec => {
    if (!search) return true;
    return JSON.stringify(rec).toLowerCase().includes(search.toLowerCase());
  });

  const exportExcel = () => {
    if (!records.length) {
      alert('No data to export!');
      return;
    }
    const ws = XLSX.utils.json_to_sheet(records);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, title);
    XLSX.writeFile(wb, `TEXFLOW_${title}_Export.xlsx`);
  };

  const renderBadge = (val) => {
    if (val === undefined || val === null) return '-';
    if (typeof val === 'string' && ['Active', 'Paid', 'Present', 'Approved', 'Shipped', 'Completed'].includes(val)) {
      return <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">{val}</span>;
    }
    if (typeof val === 'string' && ['Pending', 'In Production', 'Late', 'Processing', 'Cutting Stage', 'Sewing Floor'].includes(val)) {
      return <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-300 dark:border-amber-800">{val}</span>;
    }
    if (typeof val === 'string' && ['Inactive', 'Suspended', 'Absent', 'Rejected', 'Unpaid', 'Cancelled'].includes(val)) {
      return <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 border border-rose-300 dark:border-rose-800">{val}</span>;
    }
    return String(val);
  };

  return (
    <div className="space-y-4">
      {/* Table Header Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-500 flex items-center justify-center text-xl">
            <i className={`fa-solid ${icon || 'fa-folder-open'}`}></i>
          </div>
          <div>
            <h2 className="font-bold text-2xl text-slate-900 dark:text-white">{title}</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Total {records.length} Records in MongoDB System</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {onRefresh && (
            <button onClick={onRefresh} className="px-3 py-2 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition flex items-center space-x-1.5" title="Reload from MongoDB">
              <i className="fa-solid fa-arrows-rotate"></i>
              <span>Refresh</span>
            </button>
          )}
          <button onClick={exportExcel} className="px-3 py-2 text-xs font-semibold rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 transition flex items-center space-x-1.5">
            <i className="fa-solid fa-file-excel"></i>
            <span>Excel Export</span>
          </button>
          <button onClick={onAdd} className="px-4 py-2 text-xs font-bold rounded-xl bg-sky-600 hover:bg-sky-700 text-white shadow-lg shadow-sky-500/30 transition flex items-center space-x-1.5">
            <i className="fa-solid fa-plus"></i>
            <span>Add Record</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search in ${title}...`}
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
          />
        </div>
        <div className="text-xs text-slate-400 font-medium">
          Showing {filteredRecords.length} of {records.length} entries
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100/70 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                {columns.map((col, idx) => (
                  <th key={idx} className="py-3.5 px-4">{col}</th>
                ))}
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm font-medium">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + 1} className="py-8 text-center text-slate-400 text-xs">
                    No records found in this module collection. Click "+ Add Record" to insert data.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((row) => (
                  <tr key={row._id || row.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    {columns.map((col, cIdx) => (
                      <td key={cIdx} className="py-3 px-4 text-slate-700 dark:text-slate-200">
                        {renderBadge(row[col])}
                      </td>
                    ))}
                    <td className="py-3 px-4 text-right space-x-2">
                      <button onClick={() => onEdit(row)} className="p-1.5 text-xs text-sky-600 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-200 transition">
                        <i className="fa-solid fa-pen-to-square"></i>
                      </button>
                      <button onClick={() => onDelete(row._id || row.id)} className="p-1.5 text-xs text-rose-600 hover:text-rose-800 dark:text-rose-400 dark:hover:text-rose-200 transition">
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
