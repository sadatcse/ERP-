import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setActiveModule } from '../../redux/slices/erpSlice';

export const Sidebar = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const activeModule = useSelector((state) => state.erp.activeModule);

  const menuGroups = [
    {
      group: "Overview",
      items: [
        { key: "dashboard", label: "Executive Dashboard", icon: "fa-chart-pie", color: "text-sky-400" }
      ]
    },
    {
      group: "Organization & Governance",
      items: [
        { key: "companies", label: "Company Profiles", icon: "fa-building", color: "text-blue-400" },
        { key: "departments", label: "Departments", icon: "fa-sitemap", color: "text-indigo-400" },
        { key: "designations", label: "Designations", icon: "fa-id-badge", color: "text-purple-400" },
        { key: "users", label: "Users & Roles", icon: "fa-users-gear", color: "text-teal-400" }
      ]
    },
    {
      group: "HR & Payroll",
      items: [
        { key: "employees", label: "Employees Directory", icon: "fa-user-group", color: "text-emerald-400" },
        { key: "attendance", label: "Daily Attendance", icon: "fa-calendar-check", color: "text-emerald-400" },
        { key: "leaveApplications", label: "Leave Applications", icon: "fa-envelope-open-text", color: "text-emerald-400" },
        { key: "payroll", label: "Payroll & Salary", icon: "fa-money-check-dollar", color: "text-emerald-400" }
      ]
    },
    {
      group: "CRM & Commercial",
      items: [
        { key: "buyers", label: "Garment Buyers", icon: "fa-handshake", color: "text-amber-400" },
        { key: "suppliers", label: "Material Suppliers", icon: "fa-truck-field", color: "text-amber-400" },
        { key: "customers", label: "Wholesale Customers", icon: "fa-store", color: "text-amber-400" }
      ]
    },
    {
      group: "Products & BOM",
      items: [
        { key: "products", label: "Garment Styles Catalog", icon: "fa-vest-patches", color: "text-sky-400" },
        { key: "fabrics", label: "Fabric Master", icon: "fa-scroll", color: "text-sky-400" },
        { key: "accessories", label: "Trims & Accessories", icon: "fa-box-archive", color: "text-sky-400" },
        { key: "bom", label: "Bill of Materials (BOM)", icon: "fa-layer-group", color: "text-sky-400" }
      ]
    },
    {
      group: "Factory Production",
      items: [
        { key: "productionOrders", label: "Production Orders", icon: "fa-industry", color: "text-rose-400" },
        { key: "cutting", label: "Cutting Floor", icon: "fa-scissors", color: "text-rose-400" },
        { key: "sewing", label: "Sewing Lines", icon: "fa-circle-nodes", color: "text-rose-400" },
        { key: "finishing", label: "Finishing & Packing", icon: "fa-box-open", color: "text-rose-400" },
        { key: "qc", label: "Quality Control (QC)", icon: "fa-clipboard-check", color: "text-rose-400" }
      ]
    },
    {
      group: "Warehouse & Materials",
      items: [
        { key: "warehouses", label: "Warehouses", icon: "fa-warehouse", color: "text-cyan-400" },
        { key: "rawMaterials", label: "Raw Materials Stock", icon: "fa-cubes", color: "text-cyan-400" }
      ]
    },
    {
      group: "Procurement & Sales",
      items: [
        { key: "purchaseOrders", label: "Purchase Orders (PO)", icon: "fa-cart-shopping", color: "text-orange-400" },
        { key: "salesOrders", label: "Sales Orders (SO)", icon: "fa-file-contract", color: "text-orange-400" },
        { key: "shipment", label: "Export Shipments", icon: "fa-ship", color: "text-orange-400" }
      ]
    },
    {
      group: "Finance & Accounts",
      items: [
        { key: "accounts", label: "Chart of Accounts", icon: "fa-calculator", color: "text-purple-400" },
        { key: "invoices", label: "Invoices & Billing", icon: "fa-file-invoice-dollar", color: "text-purple-400" },
        { key: "expenses", label: "Factory Expenses", icon: "fa-receipt", color: "text-purple-400" },
        { key: "payments", label: "Payments & Vouchers", icon: "fa-vault", color: "text-purple-400" }
      ]
    },
    {
      group: "System & Config",
      items: [
        { key: "auditLogs", label: "Security Audit Logs", icon: "fa-shield-halved", color: "text-yellow-400" }
      ]
    }
  ];

  const handleSelect = (key) => {
    dispatch(setActiveModule(key));
    if (typeof window !== 'undefined') {
      window.location.hash = key;
    }
    if (onClose) onClose();
  };

  return (
    <aside className={`w-64 bg-slate-900 text-slate-300 flex flex-col flex-shrink-0 transition-all duration-300 z-30 shadow-2xl relative ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 bg-slate-950 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-sky-500/30">
            <i className="fa-solid fa-shirt"></i>
          </div>
          <div>
            <h1 className="font-bold text-lg text-white leading-none tracking-tight">TEXFLOW</h1>
            <span className="text-[10px] tracking-widest uppercase text-sky-400 font-semibold">Garments ERP Pro</span>
          </div>
        </div>
        <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-white text-lg">
          <i className="fa-solid fa-xmark"></i>
        </button>
      </div>

      {/* Nav Menu */}
      <div className="flex-1 overflow-y-auto py-4 px-2 space-y-6 custom-scrollbar">
        {menuGroups.map((grp, gIdx) => (
          <div key={gIdx}>
            <div className="px-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">{grp.group}</div>
            <nav className="space-y-1">
              {grp.items.map((item) => {
                const isActive = activeModule === item.key;
                return (
                  <button
                    key={item.key}
                    onClick={() => handleSelect(item.key)}
                    className={`w-full flex items-center px-3 py-2.5 text-sm rounded-lg transition-all duration-150 ${isActive ? 'bg-sky-600/20 text-sky-400 border-r-4 border-sky-500 font-semibold' : 'hover:bg-slate-800 text-slate-300'}`}
                  >
                    <i className={`fa-solid ${item.icon} w-6 ${item.color}`}></i>
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      {/* User Footnote */}
      <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3 overflow-hidden">
          <div className="w-8 h-8 rounded-full bg-sky-600 text-white font-bold flex items-center justify-center text-xs">
            SA
          </div>
          <div className="truncate">
            <div className="text-xs font-semibold text-white truncate">Sadat Admin</div>
            <div className="text-[10px] text-slate-400 truncate">Managing Director</div>
          </div>
        </div>
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="Database Connected"></span>
      </div>
    </aside>
  );
};
