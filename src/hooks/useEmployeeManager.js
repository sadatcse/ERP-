import { useState, useEffect, useContext, useMemo } from 'react';
import Swal from 'sweetalert2';
import useAxiosSecure from './useAxiosSecure';
import useDebounce from './useDebounce';
import useGetRoles from './useGetRoles';
import { AuthContext } from '@/providers/AuthProvider';

const INITIAL_FORM_DATA = {
  email: "",
  name: "",
  role: "staff",
  status: "active",
  photo: "",
  password: "",
  mobileNumber: "",
  department: "General",
  employeeId: "",
  nid: "",
  presentAddress: "",
  permanentAddress: "",
  joiningDate: "",
  branch: "",
  designation: "",
  reportingAuthority: "",
  salary: "",
  emergencyContact: "",
  documents: []
};

const useEmployeeManager = () => {
  const axiosSecure = useAxiosSecure();
  const { user: currentUser } = useContext(AuthContext);
  const userRoles = useGetRoles();

  const [users, setUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ ...INITIAL_FORM_DATA });
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRoleFilter, setSelectedRoleFilter] = useState("all");
  const [selectedDeptFilter, setSelectedDeptFilter] = useState("all");
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [passwordTargetUser, setPasswordTargetUser] = useState(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPageLoading, setPageLoading] = useState(true);
  const [debouncedSearchTerm] = useDebounce(searchTerm, 300);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Layout states and Mobile detection
  const [viewMode, setViewMode] = useState("auto"); // auto, scroll, cards, stack
  const [isDeptDropdownOpen, setIsDeptDropdownOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(max-width: 767px)");
      setIsMobile(mediaQuery.matches);
      const handler = (e) => setIsMobile(e.matches);
      mediaQuery.addEventListener("change", handler);
      return () => mediaQuery.removeEventListener("change", handler);
    }
  }, []);

  // Hardcoded direct permission check
  const isAuthorized = useMemo(() => {
    return currentUser?.role === "superadmin" || currentUser?.role === "admin" || currentUser?.email === "sadatcse@gmail.com";
  }, [currentUser]);

  const canAdd = isAuthorized;
  const canEdit = isAuthorized;
  const canDelete = isAuthorized;

  // Load Data
  const loadData = async () => {
    setPageLoading(true);
    try {
      const usersResponse = await axiosSecure.get("/user");
      setUsers(usersResponse.data);
    } catch (error) {
      console.error("Error fetching employees:", error);
      Swal.fire({
        title: "Connection Error",
        text: "Could not fetch employees data.",
        icon: "error",
        confirmButtonColor: "#1B4332"
      });
    } finally {
      setPageLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [axiosSecure]);

  const visibleUsers = useMemo(() => {
    return users;
  }, [users]);

  const availableRolesForFilter = useMemo(() => {
    const rolesFromDb = userRoles.filter(Boolean);
    return rolesFromDb.length > 0 ? rolesFromDb : Array.from(new Set(visibleUsers.map((u) => u.role).filter(Boolean)));
  }, [userRoles, visibleUsers]);

  const availableDeptsForFilter = useMemo(() => {
    return Array.from(new Set(visibleUsers.map((u) => u.department).filter(Boolean)));
  }, [visibleUsers]);

  const filteredUsers = useMemo(() => {
    return visibleUsers.filter(user => {
      const nameMatch = user.name?.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
      const emailMatch = user.email?.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
      const idMatch = user.employeeId?.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
      const designMatch = user.designation?.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
      
      const matchesSearch = nameMatch || emailMatch || idMatch || designMatch;
      
      const matchesRole = selectedRoleFilter === "all" || (user.role && user.role.toLowerCase() === selectedRoleFilter.toLowerCase());
      const userDept = user.department || "General";
      const matchesDept = selectedDeptFilter === "all" || userDept.toLowerCase() === selectedDeptFilter.toLowerCase();
      
      return matchesSearch && matchesRole && matchesDept;
    });
  }, [visibleUsers, debouncedSearchTerm, selectedRoleFilter, selectedDeptFilter]);

  const assignableRoles = useMemo(() => {
    return userRoles.length > 0 ? userRoles : ["superadmin", "admin", "manager", "staff"];
  }, [userRoles]);

  const openModal = (userToEdit = null) => {
    setErrors({});
    if (userToEdit) {
      setEditId(userToEdit._id);
      let formattedDate = "";
      if (userToEdit.joiningDate) {
        formattedDate = new Date(userToEdit.joiningDate).toISOString().split("T")[0];
      }
      setFormData({
        ...INITIAL_FORM_DATA,
        ...userToEdit,
        joiningDate: formattedDate
      });
    } else {
      setEditId(null);
      setFormData({
        ...INITIAL_FORM_DATA,
        role: assignableRoles.length > 0 ? assignableRoles[0] : "staff",
        department: "General"
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditId(null);
    setErrors({});
  };

  const refetchUsers = async () => {
    try {
      const response = await axiosSecure.get("/user");
      setUsers(response.data);
    } catch (error) {
      console.error("Error re-fetching employees:", error);
    }
  };

  const handleAddOrEditUser = async () => {
    if (isSubmitting) return;
    if (editId) {
      if (!canEdit) {
        Swal.fire("Restricted", "You do not have permission to edit employee profiles.", "warning");
        return;
      }
    } else {
      if (!canAdd) {
        Swal.fire("Restricted", "You do not have permission to register new employees.", "warning");
        return;
      }
    }

    // Client-side Validation
    const newErrors = {};

    if (!formData.name?.trim()) {
      newErrors.name = "Full Name is required";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    if (!formData.email?.trim()) {
      newErrors.email = "Corporate Email is required";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = "Invalid email format";
      }
    }

    if (!editId) {
      if (!formData.password) {
        newErrors.password = "Password is required for registration";
      } else if (formData.password.length < 6) {
        newErrors.password = "Password must be at least 6 characters";
      }
    }

    if (!formData.employeeId?.trim()) {
      newErrors.employeeId = "Employee ID is required";
    }

    if (!formData.mobileNumber?.trim()) {
      newErrors.mobileNumber = "Mobile Number is required";
    } else {
      const cleanMobile = formData.mobileNumber.trim().replace(/\s/g, "");
      if (!/^(?:\+88|88)?(01[3-9]\d{8})$/.test(cleanMobile)) {
        newErrors.mobileNumber = "Invalid mobile number (e.g. 01712345678)";
      }
    }

    if (formData.nid?.trim() && !/^\d{10,17}$/.test(formData.nid.trim())) {
      newErrors.nid = "NID must be between 10 and 17 digits";
    }

    if (formData.salary) {
      const sal = Number(formData.salary);
      if (isNaN(sal) || sal <= 0) {
        newErrors.salary = "Salary must be a positive number";
      }
    }

    if (formData.emergencyContact?.trim()) {
      const cleanEmergency = formData.emergencyContact.trim().replace(/\s/g, "");
      if (!/^(?:\+88|88)?(01[3-9]\d{8})$/.test(cleanEmergency) && cleanEmergency.length < 5) {
        newErrors.emergencyContact = "Invalid emergency contact number";
      }
    }

    if (!formData.role) {
      newErrors.role = "System Role is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      Swal.fire({
        title: "Validation Error",
        text: "Please check the red-highlighted fields in the form.",
        icon: "warning",
        confirmButtonColor: "#1B4332",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      if (editId) {
        await axiosSecure.put(`/user/update/${editId}`, formData);
      } else {
        await axiosSecure.post("/user/post", formData);
      }
      await refetchUsers();
      closeModal();
      Swal.fire({
        title: "Success",
        text: `Employee profile has been successfully ${editId ? "updated" : "created"}.`,
        icon: "success",
        confirmButtonColor: "#1B4332",
      });
    } catch (error) {
      Swal.fire({
        title: "Action Failed",
        text: error.response?.data?.error || error.response?.data?.message || `Failed to ${editId ? "update" : "create"} employee record.`,
        icon: "error",
        confirmButtonColor: "#1B4332",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRemove = (id) => {
    if (!canDelete) {
      Swal.fire("Restricted", "You do not have permission to delete employee profiles.", "warning");
      return;
    }
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#1B4332",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axiosSecure.delete(`/user/delete/${id}`);
          await refetchUsers();
          Swal.fire({
            title: "Deleted!",
            text: "Employee profile deleted.",
            icon: "success",
            confirmButtonColor: "#1B4332",
          });
        } catch (error) {
          Swal.fire("Error!", "Failed to delete user.", "error");
        }
      }
    });
  };

  const handleImageUpload = (url) => {
    setFormData((prev) => ({ ...prev, photo: url }));
  };

  const openPasswordModal = (user) => {
    setPasswordTargetUser(user);
    setNewPassword("");
    setConfirmPassword("");
    setIsPasswordModalOpen(true);
  };

  const closePasswordModal = () => {
    setIsPasswordModalOpen(false);
    setPasswordTargetUser(null);
  };

  const handleChangePassword = async () => {
    if (isChangingPassword) return;
    if (!canEdit) {
      Swal.fire("Restricted", "You do not have permission to modify passwords.", "warning");
      return;
    }
    if (!newPassword.trim()) {
      Swal.fire({
        title: "Validation Error",
        text: "Please enter a new password.",
        icon: "warning",
        confirmButtonColor: "#1B4332",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      Swal.fire({
        title: "Validation Error",
        text: "Passwords do not match.",
        icon: "warning",
        confirmButtonColor: "#1B4332",
      });
      return;
    }

    setIsChangingPassword(true);
    try {
      await axiosSecure.put(`/user/update/${passwordTargetUser._id}`, {
        password: newPassword,
      });
      closePasswordModal();
      Swal.fire({
        title: "Success",
        text: `Password for ${passwordTargetUser.name} has been successfully updated.`,
        icon: "success",
        confirmButtonColor: "#1B4332",
      });
    } catch (error) {
      Swal.fire({
        title: "Action Failed",
        text: error.response?.data?.message || "Failed to update password.",
        icon: "error",
        confirmButtonColor: "#1B4332",
      });
    } finally {
      setIsChangingPassword(false);
    }
  };

  const handleExportCSV = () => {
    const headers = [
      "Employee ID",
      "Full Name",
      "Email",
      "Mobile Number",
      "NID",
      "Branch",
      "Department",
      "Designation",
      "Reporting Authority",
      "Joining Date",
      "Salary",
      "Emergency Contact",
      "Status",
      "Role"
    ];

    const rows = filteredUsers.map(u => [
      u.employeeId || "N/A",
      u.name || "N/A",
      u.email || "N/A",
      u.mobileNumber || "N/A",
      u.nid || "N/A",
      u.branch || "N/A",
      u.department || "N/A",
      u.designation || "N/A",
      u.reportingAuthority || "N/A",
      u.joiningDate ? new Date(u.joiningDate).toLocaleDateString() : "N/A",
      u.salary || "N/A",
      u.emergencyContact || "N/A",
      u.status || "N/A",
      u.role || "N/A"
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.map(val => `"${String(val).replace(/"/g, '""')}"`).join(","))].join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `employees_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const totalItems = filteredUsers.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const paginatedData = useMemo(() => {
    return filteredUsers.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
    );
  }, [filteredUsers, currentPage, itemsPerPage]);

  const checkUserPrivilege = (user) => {
    return isAuthorized && currentUser?._id !== user._id;
  };

  return {
    currentUser,
    users,
    isModalOpen,
    formData,
    editId,
    searchTerm,
    selectedRoleFilter,
    selectedDeptFilter,
    isPasswordModalOpen,
    passwordTargetUser,
    newPassword,
    confirmPassword,
    isChangingPassword,
    isSubmitting,
    isPageLoading,
    currentPage,
    itemsPerPage,
    viewMode,
    isDeptDropdownOpen,
    isMobile,
    errors,
    setErrors,
    availableRolesForFilter,
    availableDeptsForFilter,
    assignableRoles,
    totalItems,
    totalPages,
    paginatedData,
    isAuthorized,
    canAdd,
    canEdit,
    canDelete,
    loadData,
    setSearchTerm,
    setSelectedRoleFilter,
    setSelectedDeptFilter,
    setIsDeptDropdownOpen,
    setViewMode,
    setCurrentPage,
    setItemsPerPage,
    setFormData,
    openModal,
    closeModal,
    handleAddOrEditUser,
    handleRemove,
    handleImageUpload,
    openPasswordModal,
    closePasswordModal,
    handleChangePassword,
    handleExportCSV,
    checkUserPrivilege,
    setNewPassword,
    setConfirmPassword
  };
};

export default useEmployeeManager;
