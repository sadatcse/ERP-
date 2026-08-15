import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Navbar } from './layout/Navbar';
import { Sidebar } from './layout/Sidebar';
import { ExecutiveDashboard } from './dashboard/ExecutiveDashboard';
import { DataTable } from './common/DataTable';
import { CrudModal } from './common/CrudModal';
import { LoginScreen } from './auth/LoginScreen';
import { initSocket } from '../socket/socketClient';
import { fetchCollectionData, saveRecord, deleteRecord, handleRealtimeDbChange, setSocketStatus, setActiveModule } from '../redux/slices/erpSlice';

const MODULE_SCHEMAS = {
  companies: { title: "Company Profiles", icon: "fa-building", cols: ["code", "companyName", "email", "phone", "status"], fields: [{ name: "companyName", label: "Company Name", required: true }, { name: "code", label: "Code", required: true }, { name: "email", label: "Email" }, { name: "phone", label: "Phone" }, { name: "status", label: "Status", type: "select", options: ["Active", "Inactive"] }] },
  departments: { title: "Departments", icon: "fa-sitemap", cols: ["deptCode", "departmentName", "headOfDept", "budget"], fields: [{ name: "deptCode", label: "Dept Code", required: true }, { name: "departmentName", label: "Dept Name", required: true }, { name: "headOfDept", label: "Head of Dept" }, { name: "budget", label: "Budget", type: "number" }] },
  designations: { title: "Designations", icon: "fa-id-badge", cols: ["desgCode", "designationTitle", "grade", "baseSalary"], fields: [{ name: "desgCode", label: "Code", required: true }, { name: "designationTitle", label: "Designation Title", required: true }, { name: "grade", label: "Grade" }, { name: "baseSalary", label: "Base Salary", type: "number" }] },
  users: { title: "System Users & Roles", icon: "fa-users-gear", cols: ["username", "name", "email", "role", "department", "status"], fields: [{ name: "username", label: "Username", required: true }, { name: "name", label: "Full Name", required: true }, { name: "email", label: "Email", required: true }, { name: "role", label: "Role", type: "select", options: ["Admin", "HR", "Production Manager", "Accountant", "Employee"] }] },
  employees: { title: "Employees Directory", icon: "fa-user-group", cols: ["employeeId", "fullName", "department", "designation", "salary", "status"], fields: [{ name: "employeeId", label: "Employee ID", required: true }, { name: "fullName", label: "Full Name", required: true }, { name: "department", label: "Department", required: true }, { name: "designation", label: "Designation", required: true }, { name: "joiningDate", label: "Joining Date", type: "date" }, { name: "salary", label: "Basic Salary ($)", type: "number" }, { name: "status", label: "Status", type: "select", options: ["Active", "On Leave", "Resigned"] }] },
  attendance: { title: "Daily Attendance", icon: "fa-calendar-check", cols: ["employeeId", "employeeName", "date", "checkIn", "checkOut", "shift", "status"], fields: [{ name: "employeeId", label: "Employee ID", required: true }, { name: "employeeName", label: "Employee Name", required: true }, { name: "date", label: "Date", type: "date", required: true }, { name: "checkIn", label: "Check In" }, { name: "checkOut", label: "Check Out" }, { name: "status", label: "Status", type: "select", options: ["Present", "Late", "Absent"] }] },
  leaveApplications: { title: "Leave Applications", icon: "fa-envelope-open-text", cols: ["applicationId", "employeeId", "employeeName", "leaveType", "startDate", "endDate", "status"], fields: [{ name: "applicationId", label: "App ID", required: true }, { name: "employeeId", label: "Employee ID", required: true }, { name: "employeeName", label: "Employee Name", required: true }, { name: "leaveType", label: "Leave Type", type: "select", options: ["Casual Leave", "Sick Leave", "Annual Leave"] }, { name: "startDate", label: "Start Date", type: "date" }, { name: "endDate", label: "End Date", type: "date" }] },
  payroll: { title: "Payroll & Salary", icon: "fa-money-check-dollar", cols: ["payrollId", "monthYear", "employeeId", "employeeName", "basicSalary", "netSalary", "status"], fields: [{ name: "payrollId", label: "Payroll ID", required: true }, { name: "monthYear", label: "Month Year", required: true }, { name: "employeeId", label: "Employee ID", required: true }, { name: "employeeName", label: "Employee Name", required: true }, { name: "basicSalary", label: "Basic Salary", type: "number" }, { name: "netSalary", label: "Net Salary", type: "number" }] },
  buyers: { title: "Garment Buyers", icon: "fa-handshake", cols: ["buyerCode", "buyerName", "country", "contactPerson", "email", "paymentTerms", "status"], fields: [{ name: "buyerCode", label: "Buyer Code", required: true }, { name: "buyerName", label: "Buyer Name", required: true }, { name: "country", label: "Country", required: true }, { name: "contactPerson", label: "Contact Person" }, { name: "email", label: "Email" }, { name: "paymentTerms", label: "Payment Terms" }] },
  suppliers: { title: "Material Suppliers", icon: "fa-truck-field", cols: ["supplierCode", "supplierName", "category", "contactPerson", "email", "status"], fields: [{ name: "supplierCode", label: "Supplier Code", required: true }, { name: "supplierName", label: "Supplier Name", required: true }, { name: "category", label: "Category", required: true }, { name: "contactPerson", label: "Contact Person" }, { name: "email", label: "Email" }] },
  customers: { title: "Wholesale Customers", icon: "fa-store", cols: ["customerCode", "customerName", "customerType", "contactPerson", "email", "status"], fields: [{ name: "customerCode", label: "Code", required: true }, { name: "customerName", label: "Customer Name", required: true }, { name: "contactPerson", label: "Contact Person" }, { name: "email", label: "Email" }] },
  products: { title: "Garment Styles Catalog", icon: "fa-vest-patches", cols: ["sku", "styleName", "category", "buyer", "season", "unitPrice", "status"], fields: [{ name: "sku", label: "Style SKU", required: true }, { name: "styleName", label: "Style Name", required: true }, { name: "category", label: "Category", required: true }, { name: "buyer", label: "Buyer Brand", required: true }, { name: "season", label: "Season" }, { name: "unitPrice", label: "Unit Price ($)", type: "number" }] },
  fabrics: { title: "Fabric Master", icon: "fa-scroll", cols: ["fabricCode", "fabricName", "composition", "gsm", "color", "unitPricePerYd", "status"], fields: [{ name: "fabricCode", label: "Fabric Code", required: true }, { name: "fabricName", label: "Fabric Name", required: true }, { name: "composition", label: "Composition" }, { name: "gsm", label: "GSM", type: "number" }, { name: "color", label: "Color" }, { name: "unitPricePerYd", label: "Price / Yd ($)", type: "number" }] },
  accessories: { title: "Trims & Accessories", icon: "fa-box-archive", cols: ["itemCode", "itemName", "accessoryType", "specification", "unit", "unitPrice", "status"], fields: [{ name: "itemCode", label: "Item Code", required: true }, { name: "itemName", label: "Item Name", required: true }, { name: "accessoryType", label: "Accessory Type", type: "select", options: ["Zippers", "Buttons", "Labels", "Thread"] }, { name: "unit", label: "Unit" }, { name: "unitPrice", label: "Price ($)", type: "number" }] },
  bom: { title: "Bill of Materials (BOM)", icon: "fa-layer-group", cols: ["bomCode", "styleName", "fabricCost", "trimsCost", "cmCost", "totalGarmentCost", "status"], fields: [{ name: "bomCode", label: "BOM Code", required: true }, { name: "styleName", label: "Style Name", required: true }, { name: "fabricCost", label: "Fabric Cost ($)", type: "number" }, { name: "trimsCost", label: "Trims Cost ($)", type: "number" }, { name: "cmCost", label: "CM Cost ($)", type: "number" }, { name: "totalGarmentCost", label: "Total Cost ($)", type: "number" }] },
  productionOrders: { title: "Production Orders", icon: "fa-industry", cols: ["orderNo", "style", "quantity", "targetLine", "startDate", "cutQuantity", "sewnQuantity", "status"], fields: [{ name: "orderNo", label: "Production No", required: true }, { name: "style", label: "Garment Style", required: true }, { name: "quantity", label: "Target Qty (Pcs)", type: "number", required: true }, { name: "targetLine", label: "Sewing Line", required: true }, { name: "startDate", label: "Start Date", type: "date" }, { name: "endDate", label: "End Date", type: "date" }] },
  cutting: { title: "Cutting Floor", icon: "fa-scissors", cols: ["orderNo", "style", "cutQuantity", "targetLine", "status"], fields: [{ name: "orderNo", label: "Order No", required: true }, { name: "cutQuantity", label: "Cut Qty", type: "number" }] },
  sewing: { title: "Sewing Lines", icon: "fa-circle-nodes", cols: ["orderNo", "style", "sewnQuantity", "targetLine", "status"], fields: [{ name: "orderNo", label: "Order No", required: true }, { name: "sewnQuantity", label: "Sewn Qty", type: "number" }] },
  finishing: { title: "Finishing & Packing", icon: "fa-box-open", cols: ["orderNo", "style", "finishedQuantity", "targetLine", "status"], fields: [{ name: "orderNo", label: "Order No", required: true }, { name: "finishedQuantity", label: "Finished Qty", type: "number" }] },
  qc: { title: "Quality Control (QC)", icon: "fa-clipboard-check", cols: ["orderNo", "style", "qcPassQuantity", "targetLine", "status"], fields: [{ name: "orderNo", label: "Order No", required: true }, { name: "qcPassQuantity", label: "QC Pass Qty", type: "number" }] },
  warehouses: { title: "Warehouses", icon: "fa-warehouse", cols: ["warehouseCode", "warehouseName", "location", "capacitySqFt", "manager", "status"], fields: [{ name: "warehouseCode", label: "Warehouse Code", required: true }, { name: "warehouseName", label: "Warehouse Name", required: true }, { name: "location", label: "Location" }, { name: "manager", label: "Manager Name" }] },
  rawMaterials: { title: "Raw Materials Stock", icon: "fa-cubes", cols: ["materialCode", "materialName", "type", "warehouse", "quantity", "unit", "unitCost", "status"], fields: [{ name: "materialCode", label: "Material Code", required: true }, { name: "materialName", label: "Material Name", required: true }, { name: "type", label: "Type", type: "select", options: ["Fabric", "Trims", "Yarn"] }, { name: "quantity", label: "Quantity", type: "number" }, { name: "unitCost", label: "Unit Cost ($)", type: "number" }] },
  purchaseOrders: { title: "Purchase Orders (PO)", icon: "fa-cart-shopping", cols: ["poNumber", "supplier", "orderDate", "deliveryDate", "totalAmount", "status"], fields: [{ name: "poNumber", label: "PO Number", required: true }, { name: "supplier", label: "Supplier Name", required: true }, { name: "orderDate", label: "Order Date", type: "date" }, { name: "deliveryDate", label: "Delivery Date", type: "date" }, { name: "totalAmount", label: "Total Amount ($)", type: "number" }] },
  salesOrders: { title: "Sales Orders (SO)", icon: "fa-file-contract", cols: ["soNumber", "buyer", "orderDate", "shipmentDate", "totalQty", "totalAmount", "status"], fields: [{ name: "soNumber", label: "SO Number", required: true }, { name: "buyer", label: "Buyer Name", required: true }, { name: "orderDate", label: "Order Date", type: "date" }, { name: "shipmentDate", label: "Shipment Date", type: "date" }, { name: "totalAmount", label: "Total Amount ($)", type: "number" }] },
  shipment: { title: "Export Shipments", icon: "fa-ship", cols: ["exportInvoiceNo", "buyer", "destinationPort", "vesselName", "etd", "totalPcs", "status"], fields: [{ name: "exportInvoiceNo", label: "Export Inv No", required: true }, { name: "buyer", label: "Buyer Name", required: true }, { name: "destinationPort", label: "Destination Port" }, { name: "vesselName", label: "Vessel Name" }, { name: "etd", label: "ETD Date", type: "date" }, { name: "totalPcs", label: "Total Pcs", type: "number" }] },
  accounts: { title: "Chart of Accounts", icon: "fa-calculator", cols: ["voucherNo", "category", "amount", "date", "approvedBy", "status"], fields: [{ name: "voucherNo", label: "Voucher No", required: true }, { name: "category", label: "Category", required: true }, { name: "amount", label: "Amount ($)", type: "number" }, { name: "date", label: "Date", type: "date" }] },
  invoices: { title: "Invoices & Billing", icon: "fa-file-invoice-dollar", cols: ["invoiceNo", "buyerName", "issueDate", "dueDate", "amount", "grandTotal", "status"], fields: [{ name: "invoiceNo", label: "Invoice No", required: true }, { name: "buyerName", label: "Buyer Name", required: true }, { name: "issueDate", label: "Issue Date", type: "date" }, { name: "dueDate", label: "Due Date", type: "date" }, { name: "grandTotal", label: "Grand Total ($)", type: "number" }] },
  expenses: { title: "Factory Expenses", icon: "fa-receipt", cols: ["voucherNo", "category", "amount", "date", "approvedBy", "status"], fields: [{ name: "voucherNo", label: "Voucher No", required: true }, { name: "category", label: "Category", required: true }, { name: "amount", label: "Amount ($)", type: "number" }, { name: "date", label: "Date", type: "date" }] },
  payments: { title: "Payments & Vouchers", icon: "fa-vault", cols: ["paymentRef", "partyName", "type", "amount", "date", "status"], fields: [{ name: "paymentRef", label: "Payment Ref", required: true }, { name: "partyName", label: "Party Name", required: true }, { name: "type", label: "Type", type: "select", options: ["PayIn", "PayOut"] }, { name: "amount", label: "Amount ($)", type: "number" }] },
  auditLogs: { title: "Security Audit Logs", icon: "fa-shield-halved", cols: ["action", "collectionName", "performedBy", "details", "ipAddress"], fields: [{ name: "action", label: "Action", required: true }, { name: "collectionName", label: "Collection", required: true }, { name: "performedBy", label: "Performed By" }] }
};

export const ReactErpApp = () => {
  const dispatch = useDispatch();
  const { activeModule, collections } = useSelector((state) => state.erp);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState(null);

  // Check auth status on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('TEXFLOW_JWT_TOKEN');
      if (token) {
        setIsAuthenticated(true);
      }
    }
  }, []);

  // Synchronize hash with activeModule
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '');
      if (hash && MODULE_SCHEMAS[hash] || hash === 'dashboard') {
        dispatch(setActiveModule(hash));
      }

      const handleHashChange = () => {
        const h = window.location.hash.replace('#', '');
        if (h && (MODULE_SCHEMAS[h] || h === 'dashboard')) {
          dispatch(setActiveModule(h));
        }
      };

      window.addEventListener('hashchange', handleHashChange);
      return () => window.removeEventListener('hashchange', handleHashChange);
    }
  }, [dispatch]);

  // Update hash when activeModule changes
  useEffect(() => {
    if (typeof window !== 'undefined' && isAuthenticated) {
      if (window.location.hash.replace('#', '') !== activeModule) {
        window.location.hash = activeModule;
      }
    }
  }, [activeModule, isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      // Initialize Socket.IO Client for real-time sync
      initSocket(
        (event) => {
          dispatch(handleRealtimeDbChange(event));
        },
        (status) => {
          dispatch(setSocketStatus(status));
        }
      );

      // Fetch data for current active module
      if (activeModule !== 'dashboard') {
        dispatch(fetchCollectionData(activeModule));
      }
    }
  }, [dispatch, activeModule, isAuthenticated]);

  const handleLoginSuccess = (user) => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('TEXFLOW_JWT_TOKEN');
      localStorage.removeItem('TEXFLOW_USER');
    }
    setIsAuthenticated(false);
  };

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark', !isDark);
  };

  if (!isAuthenticated) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  const currentConfig = MODULE_SCHEMAS[activeModule] || {
    title: activeModule,
    icon: 'fa-folder',
    cols: ['id', 'name', 'status'],
    fields: [{ name: 'name', label: 'Name', required: true }]
  };

  const records = collections[activeModule] || [];

  const handleAdd = () => {
    setEditingRow(null);
    setModalOpen(true);
  };

  const handleEdit = (row) => {
    setEditingRow(row);
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm(`Are you sure you want to soft-delete record #${id}?`)) {
      dispatch(deleteRecord({ colName: activeModule, id }));
    }
  };

  const handleSave = (formData) => {
    dispatch(saveRecord({ colName: activeModule, record: formData }));
    setModalOpen(false);
  };

  return (
    <div className={`flex h-screen overflow-hidden bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-100 ${isDark ? 'dark' : ''}`}>
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main App Workspace */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <Navbar
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          onToggleTheme={toggleTheme}
          isDark={isDark}
          onLogout={handleLogout}
        />

        {/* Scrollable Main View */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-6">
          {activeModule === 'dashboard' ? (
            <ExecutiveDashboard />
          ) : (
            <DataTable
              title={currentConfig.title}
              icon={currentConfig.icon}
              columns={currentConfig.cols}
              records={records}
              onAdd={handleAdd}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onRefresh={() => dispatch(fetchCollectionData(activeModule))}
            />
          )}
        </main>
      </div>

      {/* Crud Modal */}
      <CrudModal
        isOpen={modalOpen}
        title={currentConfig.title}
        fields={currentConfig.fields}
        initialData={editingRow}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
};
