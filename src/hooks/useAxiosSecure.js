"use client";

import axios from "axios";
import { AuthContext } from "../providers/AuthProvider";
import { useContext, useEffect } from "react";

const axiosSecure = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
});

// Stable global reference object to hold user details
const contextRef = {
  useremail: "Unknown User",
  username: "Unknown User",
  userIP: "Unknown IP",
};

// Register request and response interceptors ONCE globally
axiosSecure.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("authToken");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    // Attach user data from the global context reference
    config.headers["X-User-Email"] = contextRef.useremail;
    config.headers["X-User-Name"] = contextRef.username;
    config.headers["X-User-IP"] = contextRef.userIP;

    return config;
  },
  (error) => Promise.reject(error)
);

axiosSecure.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error("Unauthorized or Token expired");
    }
    return Promise.reject(error);
  }
);

const useAxiosSecure = () => {
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user) {
      contextRef.useremail = user.email || "Unknown User";
      contextRef.username = user.name || "Unknown User";
    } else {
      contextRef.useremail = "Unknown User";
      contextRef.username = "Unknown User";
    }
    // Note: clientIP is not in AuthContext value, default to "Unknown IP"
    contextRef.userIP = "Unknown IP";
  }, [user]);

  return axiosSecure;
};

export default useAxiosSecure;
