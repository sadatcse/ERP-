"use client";

import React, { useRef, useEffect } from "react";
import {
  FiEdit, FiTrash2, FiX, FiUsers,
  FiSearch, FiPlus, FiKey, FiDownload, FiRefreshCw
} from "react-icons/fi";
import Swal from "sweetalert2";

import SectionHeader from "@/components/Comon/SectionHeader";
import Pagination from "@/components/Comon/Pagination";
import ImageUpload from "@/components/Comon/ImageUpload";
import Preloader from "@/components/Comon/Preloader";
import useEmployeeManager from "@/hooks/useEmployeeManager";

const ResortStaff = () => {
  const manager = useEmployeeManager();
  const searchInputRef = useRef(null);

  // Key Bindings for focus
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === "Escape" && document.activeElement === searchInputRef.current) {
        manager.setSearchTerm("");
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [manager]);

  // Render Table View (Scroll variant)
  const renderTableView = () => {
    return (
      <div className="overflow-x-auto w-full transition-all duration-300">
        <table className="table w-full border-collapse">
          <thead className="bg-brand-primary text-white font-bold uppercase tracking-widest text-[10px] border-b border-brand-beige dark:border-brand-beige/20 text-left">
            <tr>
              <th className="pl-6 py-4">Employee</th>
              <th className="py-4">Employee ID / NID</th>
              <th className="py-4">Branch & Dept</th>
              <th className="py-4 text-right">Salary</th>
              <th className="py-4">Joining Date</th>
              <th className="pr-6 text-center py-4">Status & Action</th>
            </tr>
          </thead>
          <tbody>
            {manager.paginatedData.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-16 text-brand-sage text-xs font-bold tracking-widest uppercase bg-white dark:bg-brand-charcoal">
                  <div className="flex flex-col items-center gap-4">
                    <div className="p-4 bg-brand-offwhite dark:bg-brand-offwhite/5 rounded-full">
                      <FiUsers className="w-12 h-12 text-brand-sage opacity-50" />
                    </div>
                    No employees found matching criteria.
                  </div>
                </td>
              </tr>
            ) : (
              manager.paginatedData.map((user) => {
                const canAction = manager.checkUserPrivilege(user);
                return (
                  <tr key={user._id} className="hover:bg-brand-primary/5 transition-colors border-b border-brand-beige dark:border-brand-beige/10 last:border-none bg-white dark:bg-brand-charcoal text-brand-charcoal dark:text-brand-offwhite text-xs">
                    <td className="pl-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="avatar">
                          <div className="w-10 h-10 rounded-full ring-2 ring-brand-primary ring-offset-2 ring-offset-white dark:ring-offset-brand-charcoal bg-brand-offwhite dark:bg-brand-offwhite/5 flex items-center justify-center text-brand-primary font-black text-sm shadow-sm">
                            {user.photo ? (
                              <img src={user.photo} alt={user.name} />
                            ) : (
                              <span>{user.name.substring(0, 2).toUpperCase()}</span>
                            )}
                          </div>
                        </div>
                        <div>
                          <div className="font-extrabold text-brand-black dark:text-brand-offwhite text-xs uppercase tracking-wide">{user.name}</div>
                          <div className="text-[10px] text-brand-sage font-bold mt-0.5">{user.designation || "No Designation"}</div>
                          <div className="text-[9px] text-brand-sage/60 font-mono mt-0.5">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="font-mono font-bold text-brand-black dark:text-brand-offwhite/80">{user.employeeId || "N/A"}</div>
                      <div className="text-[10px] text-brand-sage font-medium mt-0.5">NID: {user.nid || "N/A"}</div>
                    </td>

                    <td className="py-4">
                      <div className="font-bold text-brand-black dark:text-brand-offwhite/80 capitalize">{user.branch || "General"}</div>
                      <div className="text-[10px] text-brand-sage font-semibold capitalize mt-0.5">{user.department || "Operations"}</div>
                    </td>

                    <td className="py-4 text-right font-mono font-extrabold text-brand-black dark:text-brand-offwhite/85">
                      {user.salary ? `৳${Number(user.salary).toLocaleString()}` : "N/A"}
                    </td>

                    <td className="py-4 font-mono text-[11px] font-bold text-brand-sage">
                      {user.joiningDate ? new Date(user.joiningDate).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) : "N/A"}
                    </td>

                    <td className="pr-6 py-4">
                      <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
                        <div className={`badge badge-sm font-black uppercase tracking-widest border-none px-2 py-2 text-[8px] ${user.status === 'active' ? 'bg-[#E6F4EA] text-[#1E8E3E] dark:bg-[#1E8E3E]/20 dark:text-[#E6F4EA]' : 'bg-[#FCE8E6] text-[#D93025] dark:bg-[#D93025]/20 dark:text-[#FCE8E6]'}`}>
                          {user.status}
                        </div>
                        <div className="flex items-center gap-1">
                          {canAction && (manager.canEdit || manager.canDelete) ? (
                            <>
                              {manager.canEdit && (
                                <>
                                  <button onClick={() => manager.openModal(user)} className="btn btn-sm btn-circle btn-ghost text-brand-sage hover:text-brand-primary hover:bg-brand-primary/10 transition-colors cursor-pointer" title="Edit Employee">
                                    <FiEdit size={14} />
                                  </button>
                                  <button onClick={() => manager.openPasswordModal(user)} className="btn btn-sm btn-circle btn-ghost text-brand-sage hover:text-brand-primary hover:bg-brand-primary/10 transition-colors cursor-pointer" title="Change Password">
                                    <FiKey size={14} />
                                  </button>
                                </>
                              )}
                              {manager.canDelete && (
                                <button onClick={() => manager.handleRemove(user._id)} className="btn btn-sm btn-circle btn-ghost text-brand-sage hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer" title="Delete Employee">
                                  <FiTrash2 size={14} />
                                </button>
                              )}
                            </>
                          ) : (
                            <div className="badge badge-ghost badge-sm text-[9px] font-bold uppercase tracking-widest text-brand-sage bg-brand-offwhite dark:bg-brand-offwhite/5 border-none select-none">Restricted</div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    );
  };

  // Render Card View
  const renderCardView = () => {
    if (manager.paginatedData.length === 0) {
      return (
        <div className="text-center py-20 text-brand-sage text-xs font-bold tracking-widest uppercase bg-white dark:bg-brand-charcoal rounded-3xl border border-brand-beige dark:border-brand-beige/20 shadow-sm w-full">
          <div className="flex flex-col items-center gap-4">
            <div className="p-4 bg-brand-offwhite dark:bg-brand-offwhite/5 rounded-full">
              <FiUsers className="w-12 h-12 text-brand-sage opacity-50" />
            </div>
            No employees found matching criteria.
          </div>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full animate-scale-in">
        {manager.paginatedData.map((user) => {
          const canAction = manager.checkUserPrivilege(user);
          return (
            <div key={user._id} className="bg-white dark:bg-brand-charcoal border border-brand-beige dark:border-brand-beige/25 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-300">
              <div className="p-6 pb-4 border-b border-brand-beige dark:border-brand-beige/10 flex items-start gap-4">
                <div className="avatar">
                  <div className="w-14 h-14 rounded-full ring-4 ring-brand-primary/10 bg-brand-offwhite dark:bg-brand-offwhite/5 flex items-center justify-center text-brand-primary font-black text-lg">
                    {user.photo ? (
                      <img src={user.photo} alt={user.name} />
                    ) : (
                      <span>{user.name.substring(0, 2).toUpperCase()}</span>
                    )}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center gap-2">
                    <span className="font-extrabold text-brand-black dark:text-brand-offwhite text-sm uppercase tracking-wide truncate">{user.name}</span>
                    <span className={`badge border-none font-black text-[8px] uppercase tracking-widest px-2 py-1.5 leading-none ${user.status === 'active' ? 'bg-[#E6F4EA] text-[#1E8E3E]' : 'bg-[#FCE8E6] text-[#D93025]'}`}>{user.status}</span>
                  </div>
                  <p className="text-xs text-brand-sage font-bold mt-0.5 truncate">{user.designation || "No Designation"}</p>
                  <p className="text-[10px] text-brand-sage/60 font-mono truncate mt-0.5">{user.email}</p>
                </div>
              </div>

              <div className="p-6 py-4 space-y-3 flex-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-brand-sage">Employee ID:</span>
                  <span className="font-mono font-bold text-brand-black dark:text-brand-offwhite">{user.employeeId || "N/A"}</span>
                </div>
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-brand-sage">Branch / Dept:</span>
                  <span className="text-brand-black dark:text-brand-offwhite capitalize">{user.branch || "General"} / {user.department || "Operations"}</span>
                </div>
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-brand-sage">Salary:</span>
                  <span className="font-mono font-bold text-brand-black dark:text-brand-offwhite">{user.salary ? `৳${Number(user.salary).toLocaleString()}` : "N/A"}</span>
                </div>
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-brand-sage">Joining Date:</span>
                  <span className="font-mono text-brand-sage">{user.joiningDate ? new Date(user.joiningDate).toLocaleDateString() : "N/A"}</span>
                </div>
              </div>

              <div className="p-4 bg-brand-offwhite/50 dark:bg-brand-charcoal/20 border-t border-brand-beige dark:border-brand-beige/10 flex justify-between items-center gap-2">
                <div className="text-[10px] font-mono text-brand-sage/60">
                  Role: <span className="capitalize font-bold">{user.role}</span>
                </div>
                <div className="flex items-center gap-1">
                  {canAction && (manager.canEdit || manager.canDelete) ? (
                    <>
                      {manager.canEdit && (
                        <>
                          <button onClick={() => manager.openModal(user)} className="btn btn-sm btn-circle btn-ghost text-brand-sage hover:text-brand-primary hover:bg-brand-primary/10 transition cursor-pointer" title="Edit Employee">
                            <FiEdit size={14} />
                          </button>
                          <button onClick={() => manager.openPasswordModal(user)} className="btn btn-sm btn-circle btn-ghost text-brand-sage hover:text-brand-primary hover:bg-brand-primary/10 transition cursor-pointer" title="Change Password">
                            <FiKey size={14} />
                          </button>
                        </>
                      )}
                      {manager.canDelete && (
                        <button onClick={() => manager.handleRemove(user._id)} className="btn btn-sm btn-circle btn-ghost text-brand-sage hover:text-red-500 hover:bg-red-50 transition cursor-pointer" title="Delete Employee">
                          <FiTrash2 size={14} />
                        </button>
                      )}
                    </>
                  ) : (
                    <span className="text-[9px] font-bold uppercase tracking-widest text-brand-sage opacity-50 px-2 select-none">Restricted</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // Render Stacked List View
  const renderStackView = () => {
    if (manager.paginatedData.length === 0) {
      return (
        <div className="text-center py-20 text-brand-sage text-xs font-bold tracking-widest uppercase bg-white dark:bg-brand-charcoal rounded-3xl border border-brand-beige dark:border-brand-beige/20 shadow-sm w-full">
          <div className="flex flex-col items-center gap-4">
            <div className="p-4 bg-brand-offwhite dark:bg-brand-offwhite/5 rounded-full">
              <FiUsers className="w-12 h-12 text-brand-sage opacity-50" />
            </div>
            No employees found matching criteria.
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-4 w-full animate-scale-in">
        {manager.paginatedData.map((user) => {
          const canAction = manager.checkUserPrivilege(user);
          return (
            <div key={user._id} className="bg-white dark:bg-brand-charcoal border border-brand-beige dark:border-brand-beige/25 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-[240px]">
                <div className="avatar">
                  <div className="w-12 h-12 rounded-full ring-2 ring-brand-primary bg-brand-offwhite dark:bg-brand-offwhite/5 flex items-center justify-center text-brand-primary font-black text-sm">
                    {user.photo ? (
                      <img src={user.photo} alt={user.name} />
                    ) : (
                      <span>{user.name.substring(0, 2).toUpperCase()}</span>
                    )}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-brand-black dark:text-brand-offwhite text-sm uppercase tracking-wide">{user.name}</span>
                    <span className="badge badge-outline border-brand-primary text-brand-primary font-bold text-[8px] uppercase px-2 py-1 leading-none">{user.role}</span>
                  </div>
                  <p className="text-xs text-brand-sage font-bold mt-0.5">{user.designation || "No Designation"} ({user.employeeId || "No ID"})</p>
                  <p className="text-[10px] text-brand-sage/60 font-mono mt-0.5">{user.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-1.5 text-xs text-brand-sage font-semibold">
                <div>
                  <span className="opacity-60 block text-[9px] uppercase tracking-wider">Branch/Dept</span>
                  <span className="text-brand-black dark:text-brand-offwhite font-bold">{user.branch || "General"} / {user.department || "Operations"}</span>
                </div>
                <div>
                  <span className="opacity-60 block text-[9px] uppercase tracking-wider">Salary</span>
                  <span className="text-brand-black dark:text-brand-offwhite font-mono font-bold">{user.salary ? `৳${Number(user.salary).toLocaleString()}` : "N/A"}</span>
                </div>
                <div>
                  <span className="opacity-60 block text-[9px] uppercase tracking-wider">Contact</span>
                  <span className="text-brand-black dark:text-brand-offwhite font-mono">{user.mobileNumber || "N/A"}</span>
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 pt-3 md:pt-0 border-brand-beige dark:border-brand-beige/10">
                <span className={`badge border-none font-black text-[8px] uppercase tracking-widest px-3 py-2.5 leading-none ${user.status === 'active' ? 'bg-[#E6F4EA] text-[#1E8E3E]' : 'bg-[#FCE8E6] text-[#D93025]'}`}>{user.status}</span>
                <div className="flex items-center gap-1">
                  {canAction && (manager.canEdit || manager.canDelete) ? (
                    <>
                      {manager.canEdit && (
                        <>
                          <button onClick={() => manager.openModal(user)} className="btn btn-sm btn-circle btn-ghost text-brand-sage hover:text-brand-primary hover:bg-brand-primary/10 transition cursor-pointer" title="Edit Employee">
                            <FiEdit size={14} />
                          </button>
                          <button onClick={() => manager.openPasswordModal(user)} className="btn btn-sm btn-circle btn-ghost text-brand-sage hover:text-brand-primary hover:bg-brand-primary/10 transition cursor-pointer" title="Change Password">
                            <FiKey size={14} />
                          </button>
                        </>
                      )}
                      {manager.canDelete && (
                        <button onClick={() => manager.handleRemove(user._id)} className="btn btn-sm btn-circle btn-ghost text-brand-sage hover:text-red-500 hover:bg-red-50 transition cursor-pointer" title="Delete Employee">
                          <FiTrash2 size={14} />
                        </button>
                      )}
                    </>
                  ) : (
                    <span className="text-[9px] font-bold uppercase tracking-widest text-brand-sage opacity-50 select-none">Restricted</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="p-4 sm:p-8 min-h-screen bg-brand-offwhite dark:bg-brand-charcoal font-sans text-brand-charcoal dark:text-brand-offwhite animate-scale-in">

      {/* Header Panel */}
      <SectionHeader
        title="Employees"
        subtitle="Manage employees, permissions, and roles"
        icon={
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        }
      >
        <button onClick={manager.handleExportCSV} className="btn btn-outline border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white rounded-xl btn-sm font-bold text-xs gap-2 h-10 px-4 cursor-pointer" title="Export CSV">
          <FiDownload />
          <span>Export</span>
        </button>

        <button onClick={manager.loadData} className="btn btn-outline border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white rounded-xl btn-sm font-bold text-xs gap-2 h-10 px-4 cursor-pointer" title="Refresh">
          <FiRefreshCw />
          <span>Refresh</span>
        </button>

        <span className="w-px h-6 bg-brand-beige dark:bg-brand-beige/20 mx-1 hidden sm:block"></span>

        {/* Mode Switcher */}
        <div className="flex items-center bg-brand-offwhite dark:bg-brand-dark-grey p-1 rounded-xl border border-brand-beige/50 dark:border-brand-dark-grey/50">
          <button
            onClick={() => manager.setViewMode("auto")}
            className={`p-2 rounded-lg transition-all duration-300 cursor-pointer ${manager.viewMode === "auto" ? "bg-brand-primary text-white" : "text-brand-sage hover:text-brand-primary"}`}
            title="Auto layout"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
              <line x1="8" y1="21" x2="16" y2="21"/>
              <line x1="12" y1="17" x2="12" y2="21"/>
              <path d="M17 9h2a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-2"/>
            </svg>
          </button>
          <button
            onClick={() => manager.setViewMode("scroll")}
            className={`p-2 rounded-lg transition-all duration-300 cursor-pointer ${manager.viewMode === "scroll" ? "bg-brand-primary text-white" : "text-brand-sage hover:text-brand-primary"}`}
            title="Table view"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M3 15h18" /></svg>
          </button>
          <button
            onClick={() => manager.setViewMode("cards")}
            className={`p-2 rounded-lg transition-all duration-300 cursor-pointer ${manager.viewMode === "cards" ? "bg-brand-primary text-white" : "text-brand-sage hover:text-brand-primary"}`}
            title="Card layout"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="8" height="8" rx="1" /><rect x="14" y="3" width="8" height="8" rx="1" /><rect x="2" y="13" width="8" height="8" rx="1" /><rect x="14" y="13" width="8" height="8" rx="1" /></svg>
          </button>
          <button
            onClick={() => manager.setViewMode("stack")}
            className={`p-2 rounded-lg transition-all duration-300 cursor-pointer ${manager.viewMode === "stack" ? "bg-brand-primary text-white" : "text-brand-sage hover:text-brand-primary"}`}
            title="List view"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></svg>
          </button>
        </div>
      </SectionHeader>

      {/* Filter bar */}
      <div className="flex flex-wrap justify-between items-center bg-white dark:bg-brand-charcoal p-4 rounded-2xl shadow-sm border border-brand-beige dark:border-brand-beige/25 mb-6 gap-4">
        {/* Left side search */}
        <div className="relative flex items-center w-full md:w-80 h-10 border border-brand-beige dark:border-brand-beige/20 rounded-full bg-brand-offwhite/50 dark:bg-brand-dark-grey/50 focus-within:border-brand-primary px-4">
          <FiSearch className="text-brand-sage text-base mr-2" />
          <input
            type="text"
            ref={searchInputRef}
            className="grow bg-transparent placeholder-brand-sage text-brand-charcoal dark:text-brand-offwhite focus:outline-none text-xs"
            placeholder="Search ID, name, email..."
            value={manager.searchTerm}
            onChange={e => {
              manager.setSearchTerm(e.target.value);
              manager.setCurrentPage(1);
            }}
          />
          {manager.searchTerm ? (
            <button onClick={() => manager.setSearchTerm("")} className="text-brand-sage hover:text-brand-primary font-bold text-sm cursor-pointer">&times;</button>
          ) : (
            <kbd className="text-[10px] font-bold text-brand-sage/60 border border-brand-beige/50 bg-white dark:bg-brand-charcoal px-1.5 py-0.5 rounded shadow-sm select-none">/</kbd>
          )}
        </div>

        {/* Right side menu */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Department Filter (Dropdown wrapper) */}
          <div className="relative">
            <button
              onClick={() => manager.setIsDeptDropdownOpen(!manager.isDeptDropdownOpen)}
              className="flex items-center gap-2 justify-between bg-white dark:bg-brand-charcoal text-brand-charcoal dark:text-brand-offwhite border border-brand-beige dark:border-brand-beige/20 rounded-full h-10 px-5 font-semibold text-xs tracking-wide cursor-pointer w-48"
            >
              <span className="capitalize">{manager.selectedDeptFilter === "all" ? "All Departments" : manager.selectedDeptFilter}</span>
              <svg className={`transition-transform duration-300 ${manager.isDeptDropdownOpen ? 'rotate-180' : ''}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
            </button>
            {manager.isDeptDropdownOpen && (
              <ul className="absolute top-12 left-0 w-48 bg-white dark:bg-brand-charcoal border border-brand-beige dark:border-brand-beige/20 rounded-2xl shadow-xl z-20 py-2 animate-scale-in">
                <li
                  onClick={() => { manager.setSelectedDeptFilter("all"); manager.setIsDeptDropdownOpen(false); manager.setCurrentPage(1); }}
                  className={`px-4 py-2 text-xs font-semibold hover:bg-brand-primary/5 cursor-pointer capitalize flex items-center justify-between ${manager.selectedDeptFilter === "all" ? "text-brand-primary bg-brand-primary/5 font-bold" : "text-brand-sage"}`}
                >
                  <span>All Departments</span>
                  {manager.selectedDeptFilter === "all" && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>}
                </li>
                {manager.availableDeptsForFilter.map((dept) => (
                  <li
                    key={dept}
                    onClick={() => { manager.setSelectedDeptFilter(dept); manager.setIsDeptDropdownOpen(false); manager.setCurrentPage(1); }}
                    className={`px-4 py-2 text-xs font-semibold hover:bg-brand-primary/5 cursor-pointer capitalize flex items-center justify-between ${manager.selectedDeptFilter === dept ? "text-brand-primary bg-brand-primary/5 font-bold" : "text-brand-sage"}`}
                  >
                    <span>{dept}</span>
                    {manager.selectedDeptFilter === dept && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Role Filter */}
          <select
            value={manager.selectedRoleFilter}
            onChange={(e) => {
              manager.setSelectedRoleFilter(e.target.value);
              manager.setCurrentPage(1);
            }}
            className="select select-sm select-bordered rounded-full bg-white dark:bg-brand-charcoal text-brand-charcoal dark:text-brand-offwhite border-brand-beige dark:border-brand-beige/20 focus:border-brand-primary focus:outline-none h-10 px-4 w-auto min-w-[150px] capitalize font-semibold text-xs tracking-wide cursor-pointer"
          >
            <option value="all">All Roles</option>
            {manager.availableRolesForFilter.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>

          {manager.canAdd && manager.assignableRoles.length > 0 && (
            <button onClick={() => manager.openModal()} className="btn bg-brand-primary text-white hover:bg-brand-secondary border-none btn-sm rounded-full shadow-md text-white hover:bg-secondary border-none gap-2 px-6 h-10 cursor-pointer">
              <FiPlus className="text-lg" />
              <span className="uppercase tracking-widest text-xs font-bold">New Employee</span>
            </button>
          )}
        </div>
      </div>

      {/* Content View Container */}
      <div className="bg-white dark:bg-brand-charcoal rounded-3xl shadow-sm border border-brand-beige dark:border-brand-beige/25 overflow-hidden p-6">
        {manager.isPageLoading ? (
          <Preloader />
        ) : (
          <>
            {manager.viewMode === "auto" && (manager.isMobile ? renderCardView() : renderTableView())}
            {manager.viewMode === "scroll" && renderTableView()}
            {manager.viewMode === "cards" && renderCardView()}
            {manager.viewMode === "stack" && renderStackView()}

            {/* Footer / Pagination Section */}
            <div className="pt-6 border-t border-brand-beige dark:border-brand-beige/10">
              <Pagination
                currentPage={manager.currentPage}
                totalPages={manager.totalPages}
                totalItems={manager.totalItems}
                itemsPerPage={manager.itemsPerPage}
                onPageChange={(page) => manager.setCurrentPage(page)}
                variant="pills"
              />
            </div>
          </>
        )}
      </div>

      {/* Modal Section for Employee Creation & Editing */}
      {manager.isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-brand-charcoal/70 backdrop-blur-sm overflow-y-auto animate-fade-in">
          {/* Clickable Backdrop */}
          <div className="fixed inset-0" onClick={manager.closeModal} />

          {/* Modal Box */}
          <div className="relative z-10 bg-white dark:bg-brand-charcoal p-0 overflow-hidden w-full max-w-[95vw] sm:max-w-3xl md:max-w-4xl max-h-[90vh] sm:max-h-[85vh] rounded-2xl shadow-2xl border border-brand-beige/20 dark:border-brand-beige/20 animate-scale-in flex flex-col my-auto">
            <div className="flex justify-between items-center p-4 sm:p-6 border-b border-brand-beige dark:border-brand-beige/20 bg-brand-offwhite dark:bg-brand-charcoal/50 flex-none">
              <h3 className="font-bold text-base sm:text-lg text-brand-black dark:text-brand-offwhite uppercase tracking-widest">
                {manager.editId ? 'Update Employee Record' : 'Register New Employee'}
              </h3>
              <button onClick={manager.closeModal} className="btn btn-sm btn-circle btn-ghost text-brand-charcoal dark:text-brand-offwhite hover:bg-brand-beige dark:hover:bg-brand-offwhite/10 cursor-pointer">
                <FiX size={20} />
              </button>
            </div>

            <div className="p-4 sm:p-8 space-y-6 flex-1 overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="form-control w-full">
                  <label className="label py-1"><span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">Full Name *</span></label>
                  <input
                    type="text"
                    value={manager.formData.name}
                    onChange={(e) => {
                      manager.setFormData({ ...manager.formData, name: e.target.value });
                      if (manager.errors.name) manager.setErrors({ ...manager.errors, name: "" });
                    }}
                    className={`input input-bordered w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite ${manager.errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-brand-primary dark:border-brand-primary/50 focus:border-brand-primary focus:ring-brand-primary'}`}
                    placeholder="e.g. John Doe"
                  />
                  {manager.errors.name && <span className="text-[10px] text-red-500 font-bold mt-1 block">{manager.errors.name}</span>}
                </div>

                <div className="form-control w-full">
                  <label className="label py-1"><span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">Corporate Email *</span></label>
                  <input
                    type="email"
                    value={manager.formData.email}
                    onChange={(e) => {
                      manager.setFormData({ ...manager.formData, email: e.target.value });
                      if (manager.errors.email) manager.setErrors({ ...manager.errors, email: "" });
                    }}
                    className={`input input-bordered w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite ${manager.errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-brand-primary dark:border-brand-primary/50 focus:border-brand-primary focus:ring-brand-primary'}`}
                    placeholder="employee@company.com"
                  />
                  {manager.errors.email && <span className="text-[10px] text-red-500 font-bold mt-1 block">{manager.errors.email}</span>}
                </div>
              </div>

              {!manager.editId && (
                <div className="form-control w-full">
                  <label className="label py-1"><span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">Password *</span></label>
                  <input
                    type="password"
                    value={manager.formData.password}
                    onChange={(e) => {
                      manager.setFormData({ ...manager.formData, password: e.target.value });
                      if (manager.errors.password) manager.setErrors({ ...manager.errors, password: "" });
                    }}
                    className={`input input-bordered w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite ${manager.errors.password ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-brand-primary dark:border-brand-primary/50 focus:border-brand-primary focus:ring-brand-primary'}`}
                    placeholder="••••••••"
                  />
                  {manager.errors.password && <span className="text-[10px] text-red-500 font-bold mt-1 block">{manager.errors.password}</span>}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="form-control w-full">
                  <label className="label py-1"><span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">Employee ID *</span></label>
                  <input
                    type="text"
                    value={manager.formData.employeeId || ""}
                    onChange={(e) => {
                      manager.setFormData({ ...manager.formData, employeeId: e.target.value });
                      if (manager.errors.employeeId) manager.setErrors({ ...manager.errors, employeeId: "" });
                    }}
                    className={`input input-bordered w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite font-mono ${manager.errors.employeeId ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-brand-primary dark:border-brand-primary/50 focus:border-brand-primary focus:ring-brand-primary'}`}
                    placeholder="e.g. EMP1024"
                  />
                  {manager.errors.employeeId && <span className="text-[10px] text-red-500 font-bold mt-1 block">{manager.errors.employeeId}</span>}
                </div>

                <div className="form-control w-full">
                  <label className="label py-1"><span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">National ID (NID)</span></label>
                  <input
                    type="text"
                    value={manager.formData.nid || ""}
                    onChange={(e) => {
                      manager.setFormData({ ...manager.formData, nid: e.target.value });
                      if (manager.errors.nid) manager.setErrors({ ...manager.errors, nid: "" });
                    }}
                    className={`input input-bordered w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite font-mono ${manager.errors.nid ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-brand-primary dark:border-brand-primary/50 focus:border-brand-primary focus:ring-brand-primary'}`}
                    placeholder="e.g. 19932619..."
                  />
                  {manager.errors.nid && <span className="text-[10px] text-red-500 font-bold mt-1 block">{manager.errors.nid}</span>}
                </div>
              </div>

              {/* Photo Upload area */}
              <div className="p-6 bg-brand-offwhite dark:bg-brand-charcoal/50 rounded-2xl border border-brand-beige dark:border-brand-beige/25">
                {manager.formData.photo && (
                  <div className="flex justify-center mb-6">
                    <div className="avatar">
                      <div className="w-24 rounded-full ring-4 ring-brand-primary ring-offset-4 ring-offset-white dark:ring-offset-brand-charcoal shadow-lg">
                        <img src={manager.formData.photo} alt="ID Preview" />
                      </div>
                    </div>
                  </div>
                )}
                <ImageUpload setImageUrl={manager.handleImageUpload} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="form-control w-full">
                  <label className="label py-1"><span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">Branch</span></label>
                  <input
                    type="text"
                    value={manager.formData.branch || ""}
                    onChange={(e) => manager.setFormData({ ...manager.formData, branch: e.target.value })}
                    className="input input-bordered border-brand-primary dark:border-brand-primary/50 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite"
                    placeholder="e.g. Head Office, Dhaka"
                  />
                </div>

                <div className="form-control w-full">
                  <label className="label py-1"><span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">Department</span></label>
                  <input
                    type="text"
                    value={manager.formData.department || ""}
                    onChange={(e) => manager.setFormData({ ...manager.formData, department: e.target.value })}
                    className="input input-bordered border-brand-primary dark:border-brand-primary/50 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite"
                    placeholder="e.g. Sales, IT"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="form-control w-full">
                  <label className="label py-1"><span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">Designation</span></label>
                  <input
                    type="text"
                    value={manager.formData.designation || ""}
                    onChange={(e) => manager.setFormData({ ...manager.formData, designation: e.target.value })}
                    className="input input-bordered border-brand-primary dark:border-brand-primary/50 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite"
                    placeholder="e.g. Manager, Senior Dev"
                  />
                </div>

                <div className="form-control w-full">
                  <label className="label py-1"><span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">Reporting Authority</span></label>
                  <input
                    type="text"
                    value={manager.formData.reportingAuthority || ""}
                    onChange={(e) => manager.setFormData({ ...manager.formData, reportingAuthority: e.target.value })}
                    className="input input-bordered border-brand-primary dark:border-brand-primary/50 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite"
                    placeholder="e.g. CEO, Director"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="form-control w-full">
                  <label className="label py-1"><span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">Joining Date</span></label>
                  <input
                    type="date"
                    value={manager.formData.joiningDate || ""}
                    onChange={(e) => manager.setFormData({ ...manager.formData, joiningDate: e.target.value })}
                    className="input input-bordered border-brand-primary dark:border-brand-primary/50 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite"
                  />
                </div>

                <div className="form-control w-full">
                  <label className="label py-1"><span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">Monthly Salary (৳)</span></label>
                  <input
                    type="number"
                    value={manager.formData.salary || ""}
                    onChange={(e) => {
                      manager.setFormData({ ...manager.formData, salary: e.target.value });
                      if (manager.errors.salary) manager.setErrors({ ...manager.errors, salary: "" });
                    }}
                    className={`input input-bordered w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite font-mono ${manager.errors.salary ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-brand-primary dark:border-brand-primary/50 focus:border-brand-primary focus:ring-brand-primary'}`}
                    placeholder="e.g. 50000"
                  />
                  {manager.errors.salary && <span className="text-[10px] text-red-500 font-bold mt-1 block">{manager.errors.salary}</span>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="form-control w-full">
                  <label className="label py-1"><span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">System Role *</span></label>
                  <select
                    value={manager.formData.role}
                    onChange={(e) => {
                      manager.setFormData({ ...manager.formData, role: e.target.value });
                      if (manager.errors.role) manager.setErrors({ ...manager.errors, role: "" });
                    }}
                    className={`select select-bordered w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite capitalize ${manager.errors.role ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-brand-primary dark:border-brand-primary/50 focus:border-brand-primary focus:ring-brand-primary'}`}
                  >
                    <option value="" disabled>Select Role</option>
                    {manager.assignableRoles.map(role => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                  {manager.errors.role && <span className="text-[10px] text-red-500 font-bold mt-1 block">{manager.errors.role}</span>}
                </div>

                <div className="form-control w-full">
                  <label className="label py-1"><span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">Duty Status</span></label>
                  <select
                    value={manager.formData.status}
                    onChange={(e) => manager.setFormData({ ...manager.formData, status: e.target.value })}
                    className="select select-bordered border-brand-primary dark:border-brand-primary/50 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite font-bold"
                  >
                    <option value="active">Active Duty</option>
                    <option value="inactive">Off Duty / Suspended</option>
                    <option value="on-leave">On Leave</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="form-control w-full">
                  <label className="label py-1"><span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">Mobile Number *</span></label>
                  <input
                    type="text"
                    value={manager.formData.mobileNumber || ""}
                    onChange={(e) => {
                      manager.setFormData({ ...manager.formData, mobileNumber: e.target.value });
                      if (manager.errors.mobileNumber) manager.setErrors({ ...manager.errors, mobileNumber: "" });
                    }}
                    className={`input input-bordered w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite font-mono ${manager.errors.mobileNumber ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-brand-primary dark:border-brand-primary/50 focus:border-brand-primary focus:ring-brand-primary'}`}
                    placeholder="e.g. 01712345678"
                  />
                  {manager.errors.mobileNumber && <span className="text-[10px] text-red-500 font-bold mt-1 block">{manager.errors.mobileNumber}</span>}
                </div>

                <div className="form-control w-full">
                  <label className="label py-1"><span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">Emergency Contact</span></label>
                  <input
                    type="text"
                    value={manager.formData.emergencyContact || ""}
                    onChange={(e) => {
                      manager.setFormData({ ...manager.formData, emergencyContact: e.target.value });
                      if (manager.errors.emergencyContact) manager.setErrors({ ...manager.errors, emergencyContact: "" });
                    }}
                    className={`input input-bordered w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite font-mono ${manager.errors.emergencyContact ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-brand-primary dark:border-brand-primary/50 focus:border-brand-primary focus:ring-brand-primary'}`}
                    placeholder="e.g. +880 181..."
                  />
                  {manager.errors.emergencyContact && <span className="text-[10px] text-red-500 font-bold mt-1 block">{manager.errors.emergencyContact}</span>}
                </div>
              </div>

              <div className="form-control w-full">
                <label className="label py-1"><span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">Present Address</span></label>
                <textarea
                  value={manager.formData.presentAddress || ""}
                  onChange={(e) => manager.setFormData({ ...manager.formData, presentAddress: e.target.value })}
                  className="textarea textarea-bordered border-brand-primary dark:border-brand-primary/50 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite h-20"
                  placeholder="Enter present address details..."
                />
              </div>

              <div className="form-control w-full">
                <label className="label py-1"><span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">Permanent Address</span></label>
                <textarea
                  value={manager.formData.permanentAddress || ""}
                  onChange={(e) => manager.setFormData({ ...manager.formData, permanentAddress: e.target.value })}
                  className="textarea textarea-bordered border-brand-primary dark:border-brand-primary/50 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite h-20"
                  placeholder="Enter permanent address details..."
                />
              </div>

              {/* Documents */}
              <div className="form-control w-full p-4 bg-brand-offwhite dark:bg-brand-offwhite/5 rounded-2xl border border-brand-beige dark:border-brand-beige/20 space-y-4">
                <label className="label py-0"><span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">Employee Documents</span></label>
                {manager.formData.documents && manager.formData.documents.length > 0 && (
                  <ul className="space-y-2">
                    {manager.formData.documents.map((doc, idx) => (
                      <li key={idx} className="flex justify-between items-center text-xs font-bold text-brand-sage bg-white dark:bg-brand-charcoal px-3 py-2 rounded-xl border border-brand-beige/50 dark:border-brand-dark-grey/50">
                        <a href={doc.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{doc.name}</a>
                        <button
                          type="button"
                          onClick={() => {
                            const updatedDocs = manager.formData.documents.filter((_, i) => i !== idx);
                            manager.setFormData({ ...manager.formData, documents: updatedDocs });
                          }}
                          className="text-red-500 hover:text-red-700 cursor-pointer font-bold animate-scale-in"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    placeholder="Doc Name (e.g. CV, NID Scan)"
                    id="newDocName"
                    className="input input-sm input-bordered border-brand-primary dark:border-brand-primary/50 bg-white dark:bg-brand-charcoal/50 w-full sm:w-1/2 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Document URL Link"
                    id="newDocUrl"
                    className="input input-sm input-bordered border-brand-primary dark:border-brand-primary/50 bg-white dark:bg-brand-charcoal/50 w-full sm:w-1/2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const nameInput = document.getElementById("newDocName");
                      const urlInput = document.getElementById("newDocUrl");
                      if (nameInput?.value && urlInput?.value) {
                        const newDoc = { name: nameInput.value.trim(), url: urlInput.value.trim() };
                        manager.setFormData({ ...manager.formData, documents: [...(manager.formData.documents || []), newDoc] });
                        nameInput.value = "";
                        urlInput.value = "";
                      } else {
                        Swal.fire("Warning", "Please enter both document name and link.", "warning");
                      }
                    }}
                    className="btn btn-sm bg-brand-primary text-white border-none cursor-pointer hover:bg-brand-secondary px-4 w-full sm:w-auto"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 p-4 sm:p-6 border-t border-brand-beige dark:border-brand-beige/20 bg-brand-offwhite dark:bg-brand-charcoal/50 flex-none">
              <button onClick={manager.closeModal} className="btn btn-ghost hover:bg-brand-beige dark:hover:bg-brand-offwhite/10 text-brand-charcoal dark:text-brand-offwhite font-bold uppercase tracking-widest text-xs px-6 cursor-pointer w-full sm:w-auto">Cancel</button>
              <button onClick={manager.handleAddOrEditUser} className="btn bg-brand-primary text-white hover:bg-brand-secondary border-none text-white font-bold uppercase tracking-widest text-xs px-8 shadow-md cursor-pointer w-full sm:w-auto" disabled={manager.isSubmitting}>
                {manager.isSubmitting ? (
                  <div className="flex items-center justify-center gap-2">
                    <span className="loading loading-spinner loading-sm text-white"></span>
                    <span>Processing...</span>
                  </div>
                ) : (manager.editId ? 'Save Changes' : 'Register')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Password Reset Modal */}
      {manager.isPasswordModalOpen && manager.passwordTargetUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-brand-charcoal/70 backdrop-blur-sm overflow-y-auto animate-fade-in">
          {/* Clickable Backdrop */}
          <div className="fixed inset-0" onClick={manager.closePasswordModal} />

          {/* Modal Box */}
          <div className="relative z-10 bg-white dark:bg-brand-charcoal p-0 overflow-hidden w-full max-w-[92vw] sm:max-w-md max-h-[90vh] sm:max-h-[85vh] rounded-2xl shadow-2xl border border-brand-beige/20 dark:border-brand-beige/20 animate-scale-in flex flex-col my-auto">
            <div className="flex justify-between items-center p-4 sm:p-6 border-b border-brand-beige dark:border-brand-beige/20 bg-brand-offwhite dark:bg-brand-charcoal/50 flex-none">
              <h3 className="font-bold text-base sm:text-lg text-brand-black dark:text-brand-offwhite uppercase tracking-widest">Change Password</h3>
              <button onClick={manager.closePasswordModal} className="btn btn-sm btn-circle btn-ghost text-brand-charcoal dark:text-brand-offwhite hover:bg-brand-beige dark:hover:bg-brand-offwhite/10 cursor-pointer">
                <FiX size={20} />
              </button>
            </div>

            <div className="p-4 sm:p-8 space-y-6 flex-1 overflow-y-auto custom-scrollbar">
              <div className="text-sm text-brand-charcoal dark:text-brand-offwhite/80">
                Change password for employee: <strong className="text-brand-primary uppercase tracking-wide">{manager.passwordTargetUser.name}</strong> ({manager.passwordTargetUser.email})
              </div>

              <div className="form-control w-full">
                <label className="label py-1">
                  <span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">New Password</span>
                </label>
                <input
                  type="password"
                  value={manager.newPassword}
                  onChange={(e) => manager.setNewPassword(e.target.value)}
                  className="input input-bordered border-brand-primary dark:border-brand-primary/50 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite"
                  placeholder="••••••••"
                />
              </div>

              <div className="form-control w-full">
                <label className="label py-1">
                  <span className="label-text text-xs font-bold text-brand-sage uppercase tracking-widest">Confirm New Password</span>
                </label>
                <input
                  type="password"
                  value={manager.confirmPassword}
                  onChange={(e) => manager.setConfirmPassword(e.target.value)}
                  className="input input-bordered border-brand-primary dark:border-brand-primary/50 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary w-full bg-white dark:bg-brand-charcoal/50 text-brand-charcoal dark:text-brand-offwhite"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 p-4 sm:p-6 border-t border-brand-beige dark:border-brand-beige/20 bg-brand-offwhite dark:bg-brand-charcoal/50 flex-none">
              <button onClick={manager.closePasswordModal} className="btn btn-ghost hover:bg-brand-beige dark:hover:bg-brand-offwhite/10 text-brand-charcoal dark:text-brand-offwhite font-bold uppercase tracking-widest text-xs px-6 cursor-pointer w-full sm:w-auto">Cancel</button>
              <button onClick={manager.handleChangePassword} className="btn bg-brand-primary text-white hover:bg-brand-secondary border-none text-white font-bold uppercase tracking-widest text-xs px-8 shadow-md cursor-pointer w-full sm:w-auto" disabled={manager.isChangingPassword}>
                {manager.isChangingPassword ? (
                  <div className="flex items-center justify-center gap-2">
                    <span className="loading loading-spinner loading-sm text-white"></span>
                    <span>Processing...</span>
                  </div>
                ) : 'Update Password'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ResortStaff;