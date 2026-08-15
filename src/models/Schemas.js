import mongoose from 'mongoose';

const { Schema } = mongoose;

// Base schema options helper
const schemaOptions = {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
};

// Common fields mixin function
const addBaseFields = (definition) => {
  return {
    ...definition,
    isDeleted: { type: Boolean, default: false, index: true },
    isActive: { type: Boolean, default: true, index: true },
    status: { type: String, default: 'Active', index: true }
  };
};

// Helper to create and export Mongoose model safely
const createModel = (modelName, schemaDef) => {
  if (mongoose.models && mongoose.models[modelName]) {
    return mongoose.models[modelName];
  }
  const schema = new Schema(addBaseFields(schemaDef), schemaOptions);
  
  // Soft delete query plugin
  schema.pre(/^find/, function () {
    if (this.getFilter().isDeleted === undefined) {
      this.where({ isDeleted: false });
    }
  });

  return mongoose.model(modelName, schema);
};

/* 1. Companies */
export const Company = createModel('Company', {
  code: { type: String, required: true, uppercase: true, trim: true },
  companyName: { type: String, required: true, trim: true },
  taxId: { type: String, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, required: true, trim: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  country: { type: String, required: true, default: 'Bangladesh' },
  currency: { type: String, default: 'USD' },
  logoUrl: { type: String }
});

/* 2. Permissions */
export const Permission = createModel('Permission', {
  name: { type: String, required: true, trim: true },
  module: { type: String, required: true },
  description: { type: String }
});

/* 3. Roles */
export const Role = createModel('Role', {
  roleName: { type: String, required: true, trim: true },
  code: { type: String, required: true, lowercase: true },
  description: { type: String },
  permissions: [{ type: Schema.Types.ObjectId, ref: 'Permission' }]
});

/* 4. Users */
export const User = createModel('User', {
  username: { type: String, required: true, trim: true },
  name: { type: String, required: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, required: true, default: 'Employee' },
  roleRef: { type: Schema.Types.ObjectId, ref: 'Role' },
  company: { type: Schema.Types.ObjectId, ref: 'Company' },
  mobileNumber: { type: String },
  department: { type: String },
  lastLogin: { type: Date }
});

/* 5. Departments */
export const Department = createModel('Department', {
  deptCode: { type: String, required: true, uppercase: true },
  departmentName: { type: String, required: true, trim: true },
  headOfDept: { type: String },
  budget: { type: Number, default: 0 }
});

/* 6. Designations */
export const Designation = createModel('Designation', {
  desgCode: { type: String, required: true, uppercase: true },
  designationTitle: { type: String, required: true, trim: true },
  grade: { type: String, required: true },
  baseSalary: { type: Number, default: 0 }
});

/* 7. Employees */
export const Employee = createModel('Employee', {
  employeeId: { type: String, required: true, uppercase: true },
  fullName: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true },
  phone: { type: String, required: true },
  department: { type: String, required: true },
  departmentRef: { type: Schema.Types.ObjectId, ref: 'Department' },
  designation: { type: String, required: true },
  designationRef: { type: Schema.Types.ObjectId, ref: 'Designation' },
  joiningDate: { type: String, required: true },
  salary: { type: Number, required: true, default: 0 },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], default: 'Male' },
  address: { type: String }
});

/* 8. Buyers */
export const Buyer = createModel('Buyer', {
  buyerCode: { type: String, required: true, uppercase: true },
  buyerName: { type: String, required: true, trim: true },
  country: { type: String, required: true },
  contactPerson: { type: String, required: true },
  email: { type: String, required: true, lowercase: true },
  phone: { type: String, required: true },
  paymentTerms: { type: String, default: 'LC 60 Days' },
  creditLimit: { type: Number, default: 100000 }
});

/* 9. Suppliers */
export const Supplier = createModel('Supplier', {
  supplierCode: { type: String, required: true, uppercase: true },
  supplierName: { type: String, required: true, trim: true },
  category: { type: String, required: true },
  contactPerson: { type: String, required: true },
  email: { type: String, required: true, lowercase: true },
  phone: { type: String, required: true },
  country: { type: String, default: 'Bangladesh' },
  leadTimeDays: { type: Number, default: 15 }
});

/* 10. Customers */
export const Customer = createModel('Customer', {
  customerCode: { type: String, required: true, uppercase: true },
  customerName: { type: String, required: true, trim: true },
  customerType: { type: String, default: 'Wholesale' },
  contactPerson: { type: String, required: true },
  email: { type: String, required: true, lowercase: true },
  phone: { type: String, required: true },
  city: { type: String }
});

/* 11. Categories */
export const Category = createModel('Category', {
  categoryCode: { type: String, required: true, uppercase: true },
  categoryName: { type: String, required: true, trim: true },
  description: { type: String }
});

/* 12. Products */
export const Product = createModel('Product', {
  sku: { type: String, required: true, uppercase: true },
  styleName: { type: String, required: true, trim: true },
  category: { type: String, required: true },
  categoryRef: { type: Schema.Types.ObjectId, ref: 'Category' },
  buyer: { type: String, required: true },
  buyerRef: { type: Schema.Types.ObjectId, ref: 'Buyer' },
  season: { type: String, required: true },
  unitPrice: { type: Number, required: true, default: 0 },
  targetFOB: { type: Number, default: 0 },
  sampleStatus: { type: String, default: 'Approved' }
});

/* 13. Fabrics */
export const Fabric = createModel('Fabric', {
  fabricCode: { type: String, required: true, uppercase: true },
  fabricName: { type: String, required: true, trim: true },
  composition: { type: String, required: true },
  gsm: { type: Number, required: true },
  color: { type: String, required: true },
  unitPricePerYd: { type: Number, required: true, default: 0 },
  supplier: { type: String }
});

/* 14. Accessories */
export const Accessory = createModel('Accessory', {
  itemCode: { type: String, required: true, uppercase: true },
  itemName: { type: String, required: true, trim: true },
  accessoryType: { type: String, required: true },
  specification: { type: String },
  unit: { type: String, default: 'Pcs' },
  unitPrice: { type: Number, required: true, default: 0 }
});

/* 15. Warehouses */
export const Warehouse = createModel('Warehouse', {
  warehouseCode: { type: String, required: true, uppercase: true },
  warehouseName: { type: String, required: true, trim: true },
  location: { type: String, required: true },
  capacitySqFt: { type: Number, default: 50000 },
  manager: { type: String }
});

/* 16. Stock */
export const Stock = createModel('Stock', {
  materialCode: { type: String, required: true, uppercase: true },
  materialName: { type: String, required: true, trim: true },
  type: { type: String, required: true },
  warehouse: { type: String, required: true },
  warehouseRef: { type: Schema.Types.ObjectId, ref: 'Warehouse' },
  quantity: { type: Number, required: true, default: 0 },
  unit: { type: String, required: true, default: 'Yards' },
  reorderLevel: { type: Number, required: true, default: 1000 },
  unitCost: { type: Number, required: true, default: 0 }
});

/* 17. Purchase Orders */
export const PurchaseOrder = createModel('PurchaseOrder', {
  poNumber: { type: String, required: true, uppercase: true },
  supplier: { type: String, required: true },
  supplierRef: { type: Schema.Types.ObjectId, ref: 'Supplier' },
  orderDate: { type: String, required: true },
  deliveryDate: { type: String, required: true },
  totalAmount: { type: Number, required: true, default: 0 },
  paymentTerms: { type: String, default: 'LC' }
});

/* 18. Sales Orders */
export const SalesOrder = createModel('SalesOrder', {
  soNumber: { type: String, required: true, uppercase: true },
  buyer: { type: String, required: true },
  buyerRef: { type: Schema.Types.ObjectId, ref: 'Buyer' },
  orderDate: { type: String, required: true },
  shipmentDate: { type: String, required: true },
  totalQty: { type: Number, required: true, default: 0 },
  totalAmount: { type: Number, required: true, default: 0 }
});

/* 19. Production Orders */
export const ProductionOrder = createModel('ProductionOrder', {
  orderNo: { type: String, required: true, uppercase: true },
  style: { type: String, required: true },
  productRef: { type: Schema.Types.ObjectId, ref: 'Product' },
  quantity: { type: Number, required: true, default: 0 },
  targetLine: { type: String, required: true },
  startDate: { type: String, required: true },
  endDate: { type: String, required: true },
  cutQuantity: { type: Number, default: 0 },
  sewnQuantity: { type: Number, default: 0 },
  finishedQuantity: { type: Number, default: 0 },
  qcPassQuantity: { type: Number, default: 0 }
});

/* 20. BOM (Bill of Materials) */
export const BOM = createModel('BOM', {
  bomCode: { type: String, required: true, uppercase: true },
  styleName: { type: String, required: true },
  productRef: { type: Schema.Types.ObjectId, ref: 'Product' },
  fabricCost: { type: Number, required: true, default: 0 },
  trimsCost: { type: Number, required: true, default: 0 },
  cmCost: { type: Number, required: true, default: 0 },
  totalGarmentCost: { type: Number, required: true, default: 0 }
});

/* 21. Attendance */
export const Attendance = createModel('Attendance', {
  employeeId: { type: String, required: true },
  employeeRef: { type: Schema.Types.ObjectId, ref: 'Employee' },
  employeeName: { type: String, required: true },
  date: { type: String, required: true },
  checkIn: { type: String, default: '09:00 AM' },
  checkOut: { type: String, default: '05:00 PM' },
  shift: { type: String, default: 'Morning' },
  remarks: { type: String }
});

/* 22. Leave */
export const Leave = createModel('Leave', {
  applicationId: { type: String, required: true, uppercase: true },
  employeeId: { type: String, required: true },
  employeeName: { type: String, required: true },
  leaveType: { type: String, required: true },
  startDate: { type: String, required: true },
  endDate: { type: String, required: true },
  daysCount: { type: Number, required: true, default: 1 },
  reason: { type: String }
});

/* 23. Payroll */
export const Payroll = createModel('Payroll', {
  payrollId: { type: String, required: true, uppercase: true },
  monthYear: { type: String, required: true },
  employeeId: { type: String, required: true },
  employeeName: { type: String, required: true },
  basicSalary: { type: Number, required: true, default: 0 },
  allowance: { type: Number, default: 0 },
  deductions: { type: Number, default: 0 },
  netSalary: { type: Number, required: true, default: 0 }
});

/* 24. Expenses */
export const Expense = createModel('Expense', {
  voucherNo: { type: String, required: true, uppercase: true },
  category: { type: String, required: true },
  amount: { type: Number, required: true, default: 0 },
  date: { type: String, required: true },
  approvedBy: { type: String, required: true },
  paymentMethod: { type: String, default: 'Bank Transfer' },
  notes: { type: String }
});

/* 25. Income */
export const Income = createModel('Income', {
  receiptNo: { type: String, required: true, uppercase: true },
  source: { type: String, required: true },
  amount: { type: Number, required: true, default: 0 },
  date: { type: String, required: true },
  paymentMethod: { type: String, default: 'Letter of Credit' },
  notes: { type: String }
});

/* 26. Payments */
export const Payment = createModel('Payment', {
  paymentRef: { type: String, required: true, uppercase: true },
  partyName: { type: String, required: true },
  type: { type: String, required: true },
  amount: { type: Number, required: true, default: 0 },
  date: { type: String, required: true },
  accountName: { type: String, required: true },
  reference: { type: String }
});

/* 27. Invoices */
export const Invoice = createModel('Invoice', {
  invoiceNo: { type: String, required: true, uppercase: true },
  buyerName: { type: String, required: true },
  issueDate: { type: String, required: true },
  dueDate: { type: String, required: true },
  amount: { type: Number, required: true, default: 0 },
  taxAmount: { type: Number, default: 0 },
  grandTotal: { type: Number, required: true, default: 0 }
});

/* 28. Shipments */
export const Shipment = createModel('Shipment', {
  exportInvoiceNo: { type: String, required: true, uppercase: true },
  buyer: { type: String, required: true },
  destinationPort: { type: String, required: true },
  vesselName: { type: String, required: true },
  etd: { type: String, required: true },
  containerQty: { type: Number, default: 1 },
  totalPcs: { type: Number, required: true, default: 0 }
});

/* 29. Accounts */
export const Account = createModel('Account', {
  voucherNo: { type: String, required: true, uppercase: true },
  category: { type: String, required: true },
  amount: { type: Number, required: true, default: 0 },
  date: { type: String, required: true },
  approvedBy: { type: String, required: true }
});

/* 30. Notifications */
export const Notification = createModel('Notification', {
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, default: 'info' },
  recipientRole: { type: String, default: 'All' },
  isRead: { type: Boolean, default: false }
});

/* 31. AuditLogs */
export const AuditLog = createModel('AuditLog', {
  action: { type: String, required: true },
  collectionName: { type: String, required: true },
  performedBy: { type: String, default: 'System' },
  details: { type: String },
  ipAddress: { type: String, default: '127.0.0.1' }
});

// Map of collection keys to Mongoose models
export const modelsMap = {
  companies: Company,
  permissions: Permission,
  roles: Role,
  users: User,
  departments: Department,
  designations: Designation,
  employees: Employee,
  buyers: Buyer,
  suppliers: Supplier,
  customers: Customer,
  categories: Category,
  products: Product,
  fabrics: Fabric,
  accessories: Accessory,
  warehouses: Warehouse,
  stock: Stock,
  rawMaterials: Stock,
  purchaseOrders: PurchaseOrder,
  salesOrders: SalesOrder,
  productionOrders: ProductionOrder,
  cutting: ProductionOrder,
  sewing: ProductionOrder,
  finishing: ProductionOrder,
  qc: ProductionOrder,
  bom: BOM,
  attendance: Attendance,
  leaveApplications: Leave,
  leave: Leave,
  payroll: Payroll,
  expenses: Expense,
  income: Income,
  payments: Payment,
  accounts: Account,
  invoices: Invoice,
  shipment: Shipment,
  shipments: Shipment,
  notifications: Notification,
  auditLogs: AuditLog
};
