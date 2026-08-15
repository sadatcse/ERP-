"use client";

import React from "react";
import {
  MdHome,
  MdPeople,
  MdAdminPanelSettings,
} from "react-icons/md";

const menuItems = () => {
  return [
    // Dashboard
    {
      title: "Dashboard",
      path: "/dashboard/home",
      icon: <MdHome className="text-lg" />,
    },
    // Permissions
    {
      title: "Permissions",
      path: "/dashboard/setting/permission",
      icon: <MdAdminPanelSettings className="text-lg" />,
    },
    // Employee Management
    {
      title: "Employee Management",
      path: "/dashboard/staff",
      icon: <MdPeople className="text-lg" />,
    },
  ];
};

export default menuItems;
