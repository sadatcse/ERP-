"use client";

import React, { useState, useEffect, useCallback } from "react";
import { FiUsers, FiLock, FiUser, FiArrowRight, FiActivity } from "react-icons/fi";
import Link from "next/link";
import { motion } from "framer-motion";

import MtableLoading from "@/components/Comon/MtableLoading";
import useAxiosSecure from "@/hooks/useAxiosSecure";

const HomePage = () => {
  const axiosSecure = useAxiosSecure();
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    totalRoles: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  const fetchDashboardStats = useCallback(async () => {
    setIsLoading(true);
    try {
      // Fetch users
      const usersRes = await axiosSecure.get("/user");
      const users = usersRes.data || [];
      const activeUsersCount = users.filter(u => u.status === "active").length;

      // Fetch roles
      const rolesRes = await axiosSecure.get("/userrole");
      const roles = rolesRes.data || [];

      setStats({
        totalUsers: users.length,
        activeUsers: activeUsersCount,
        totalRoles: roles.length,
      });
    } catch (error) {
      console.error("Error fetching admin dashboard statistics:", error);
    } finally {
      setIsLoading(false);
    }
  }, [axiosSecure]);

  useEffect(() => {
    fetchDashboardStats();
  }, [fetchDashboardStats]);

  if (isLoading) {
    return (
      <div className="flex h-[70vh] items-center justify-center bg-brand-offwhite dark:bg-brand-charcoal">
        <MtableLoading />
      </div>
    );
  }

  const cardsData = [
    {
      title: "Total Employees",
      value: stats.totalUsers,
      icon: <FiUsers className="w-5 h-5" />,
      color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      description: "Total accounts registered",
      link: "/dashboard/staff",
    },
    {
      title: "Active Employees",
      value: stats.activeUsers,
      icon: <FiActivity className="w-5 h-5" />,
      color: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
      description: "Employees currently active",
      link: "/dashboard/staff",
    },
    {
      title: "Configured Roles",
      value: stats.totalRoles,
      icon: <FiLock className="w-5 h-5" />,
      color: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      description: "Access permission groups",
      link: "/dashboard/setting/permission",
    },
  ];

  return (
    <div className="p-4 sm:p-8 min-h-screen bg-brand-offwhite dark:bg-brand-charcoal text-brand-charcoal dark:text-brand-offwhite font-sans animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-brand-black dark:text-brand-offwhite">
            Administrative Portal
          </h1>
          <p className="text-xs font-bold text-brand-sage uppercase tracking-widest mt-1">
            System access control & user directory management
          </p>
        </div>
        <div className="text-xs font-mono font-bold text-brand-sage bg-white dark:bg-brand-charcoal/50 p-2.5 rounded-xl border border-brand-beige/50 dark:border-brand-dark-grey/50">
          Last Updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {cardsData.map((card, i) => (
          <Link href={card.link} key={card.title} className="block">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white dark:bg-brand-charcoal p-5 rounded-2xl shadow-sm border border-brand-beige dark:border-brand-beige/20 flex flex-col justify-between h-40 cursor-pointer"
            >
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-black text-brand-sage uppercase tracking-widest leading-none">
                  {card.title}
                </span>
                <div className={`p-2 rounded-full ${card.color}`}>{card.icon}</div>
              </div>
              <div className="my-2">
                <span className="text-2xl font-black font-mono tracking-tight leading-none text-brand-black dark:text-brand-offwhite">
                  {card.value}
                </span>
              </div>
              <div className="text-[10px] font-semibold text-brand-sage/80 truncate">
                {card.description}
              </div>
            </motion.div>
          </Link>
        ))}
      </div>

      {/* Portal Operations Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Card - Info */}
        <div className="bg-white dark:bg-brand-charcoal p-6 rounded-3xl border border-brand-beige dark:border-brand-beige/20 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-md font-black uppercase tracking-widest text-brand-black dark:text-brand-offwhite">
                Access Overview
              </h3>
              <p className="text-[10px] font-bold text-brand-sage uppercase tracking-wider mt-0.5">
                Employees & Roles Audit
              </p>
            </div>
            <span className="badge border-none font-bold text-[10px] uppercase bg-brand-primary/10 text-brand-primary px-3 py-2 rounded-full">
              System Live
            </span>
          </div>

          <div className="text-xs text-brand-sage leading-relaxed space-y-3">
            <p>
              This portal allows you to manage user registration, update department assignments, and configure role-based access control rules.
            </p>
            <p>
              Ensure new employees are assigned correct roles and active status. You can customize the permissions map for each role directly inside the access controls panel.
            </p>
          </div>
        </div>

        {/* Right Card - Navigation Action Grid */}
        <div className="bg-white dark:bg-brand-charcoal p-6 rounded-3xl border border-brand-beige dark:border-brand-beige/20 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-md font-black uppercase tracking-widest text-brand-black dark:text-brand-offwhite">
              System Admin Controls
            </h3>
            <p className="text-xs text-brand-sage leading-relaxed">
              Navigate directly to the settings panel or staff directories to run updates.
            </p>
          </div>

          <div className="space-y-3 pt-6">
            <Link
              href="/dashboard/staff"
              className="btn btn-outline border-brand-primary hover:bg-brand-primary text-brand-primary hover:text-white rounded-2xl w-full justify-between px-5 font-bold uppercase tracking-widest text-xs h-12 flex items-center transition-all duration-300"
            >
              <div className="flex items-center gap-2">
                <FiUsers />
                <span>Employee Directory</span>
              </div>
              <FiArrowRight />
            </Link>

            <Link
              href="/dashboard/setting/permission"
              className="btn btn-outline border-brand-primary hover:bg-brand-primary text-brand-primary hover:text-white rounded-2xl w-full justify-between px-5 font-bold uppercase tracking-widest text-xs h-12 flex items-center transition-all duration-300"
            >
              <div className="flex items-center gap-2">
                <FiLock />
                <span>Access Control Rules</span>
              </div>
              <FiArrowRight />
            </Link>

            <Link
              href="/dashboard/profile"
              className="btn btn-outline border-brand-primary hover:bg-brand-primary text-brand-primary hover:text-white rounded-2xl w-full justify-between px-5 font-bold uppercase tracking-widest text-xs h-12 flex items-center transition-all duration-300"
            >
              <div className="flex items-center gap-2">
                <FiUser />
                <span>My Profile Settings</span>
              </div>
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
