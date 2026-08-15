import bcrypt from 'bcryptjs';
import {
  Company, User, Role, Permission, Employee, Department, Designation,
  Buyer, Supplier, Customer, Product, Category, Fabric, Accessory,
  Warehouse, Stock, PurchaseOrder, SalesOrder, ProductionOrder, BOM,
  Attendance, Leave, Payroll, Expense, Income, Payment, Account, Invoice,
  Shipment, Notification, AuditLog
} from '../models/Schemas.js';

export const seedDatabase = async (force = false) => {
  try {
    console.log('🌱 Seeding complete Garments ERP dataset across ALL 30 UI routes...');

    const dropCollectionIndexes = async (model) => {
      try { await model.collection.dropIndexes(); } catch (e) {}
    };

    const modelsList = [
      Company, Permission, Role, User, Department, Designation, Employee,
      Buyer, Supplier, Customer, Category, Product, Fabric, Accessory,
      Warehouse, Stock, PurchaseOrder, SalesOrder, ProductionOrder, BOM,
      Attendance, Leave, Payroll, Expense, Income, Payment, Account, Invoice,
      Shipment, Notification, AuditLog
    ];

    for (const m of modelsList) {
      await dropCollectionIndexes(m);
      try { await m.deleteMany({}); } catch (e) {}
    }

    // 1. Companies (3 Records)
    let company1;
    try {
      company1 = await Company.create({
        code: 'TEX-01',
        companyName: 'TEXFLOW Apparels & Textiles Ltd.',
        taxId: 'TX-9988776655',
        email: 'contact@texflow-garments.com',
        phone: '+880-2-9884433',
        address: 'Plot 42, DEPZ Industrial Zone, Savar',
        city: 'Dhaka',
        country: 'Bangladesh',
        currency: 'USD'
      });
      await Company.create({
        code: 'TEX-02',
        companyName: 'TEXFLOW Knit & Dyeing Unit 2',
        taxId: 'TX-4455667788',
        email: 'unit2@texflow-garments.com',
        phone: '+880-2-9885566',
        address: 'Plot 108, Gazipur Industrial Area',
        city: 'Gazipur',
        country: 'Bangladesh',
        currency: 'USD'
      });
    } catch (e) { console.warn('Companies seed:', e.message); }

    // 2. Permissions (5 Records)
    let permHR, permProd, permFin, permMerch, permStore;
    try {
      permHR = await Permission.create({ name: 'Manage HR & Attendance', module: 'HR', description: 'Create and edit employees, attendance & payroll' });
      permProd = await Permission.create({ name: 'Manage Production Lines', module: 'Production', description: 'Track sewing output, cutting & finishing' });
      permFin = await Permission.create({ name: 'Manage Commercial & Accounts', module: 'Finance', description: 'Access LC, invoices, vouchers & expenses' });
      permMerch = await Permission.create({ name: 'Manage Merchandising & Orders', module: 'Merchandising', description: 'Create BOMs, Sales Orders & Style Catalogs' });
      permStore = await Permission.create({ name: 'Manage Warehouse & Inventory', module: 'Inventory', description: 'Monitor raw material stock and reorder alerts' });
    } catch (e) { console.warn('Permissions seed:', e.message); }

    // 3. Roles (4 Records)
    let adminRole, hrRole, prodRole, finRole;
    try {
      adminRole = await Role.create({ roleName: 'Super Admin', code: 'admin', description: 'Full System Access', permissions: permHR ? [permHR._id] : [] });
      hrRole = await Role.create({ roleName: 'HR Director', code: 'hr', description: 'Human Resource & Workforce', permissions: permHR ? [permHR._id] : [] });
      prodRole = await Role.create({ roleName: 'Production Manager', code: 'production', description: 'Factory Floor Operations', permissions: permProd ? [permProd._id] : [] });
      finRole = await Role.create({ roleName: 'Chief Accountant', code: 'accounts', description: 'Financial Accounting & Banking', permissions: permFin ? [permFin._id] : [] });
    } catch (e) { console.warn('Roles seed:', e.message); }

    // 4. Users (6 Users)
    try {
      const hashedPassword = await bcrypt.hash('12345678', 10);
      const userList = [
        { username: 'superadmin', name: 'Apon Khan', email: 'sadatcse@gmail.com', password: hashedPassword, role: 'Admin', mobileNumber: '01812345678', department: 'Executive Management', isDeleted: false, isActive: true, status: 'Active' },
        { username: 'hrmanager', name: 'Nasrin Sultana', email: 'hr@texflow.com', password: hashedPassword, role: 'HR', mobileNumber: '01711223344', department: 'Human Resources', isDeleted: false, isActive: true, status: 'Active' },
        { username: 'prodmanager', name: 'Tariqul Islam', email: 'prod@texflow.com', password: hashedPassword, role: 'Production Manager', mobileNumber: '01911223344', department: 'Production Floor', isDeleted: false, isActive: true, status: 'Active' },
        { username: 'accountant', name: 'Mahmudur Rahman', email: 'accounts@texflow.com', password: hashedPassword, role: 'Accountant', mobileNumber: '01511223344', department: 'Finance & Accounts', isDeleted: false, isActive: true, status: 'Active' },
        { username: 'merchandiser', name: 'Sharmin Akter', email: 'merch@texflow.com', password: hashedPassword, role: 'Senior Merchandiser', mobileNumber: '01822334455', department: 'Merchandising & Sales', isDeleted: false, isActive: true, status: 'Active' },
        { username: 'storekeeper', name: 'Sultan Mahmud', email: 'store@texflow.com', password: hashedPassword, role: 'Warehouse Manager', mobileNumber: '01733445566', department: 'Logistics & Warehouse', isDeleted: false, isActive: true, status: 'Active' }
      ];
      for (const u of userList) {
        try { await User.create(u); } catch(e) { console.warn('User err:', e.message); }
      }
    } catch (e) { console.warn('Users seed:', e.message); }

    // 5. Departments (8 Departments)
    try {
      await Department.create([
        { deptCode: 'HR-01', departmentName: 'Human Resources & Compliance', headOfDept: 'Nasrin Sultana', budget: 180000 },
        { deptCode: 'PRD-01', departmentName: 'Sewing & Production Lines', headOfDept: 'Tariqul Islam', budget: 1200000 },
        { deptCode: 'CUT-01', departmentName: 'Cutting Floor & Spreading', headOfDept: 'Kabir Hossain', budget: 450000 },
        { deptCode: 'FIN-01', departmentName: 'Finance, Tax & Accounts', headOfDept: 'Mahmudur Rahman', budget: 350000 },
        { deptCode: 'MER-01', departmentName: 'Merchandising & Product Development', headOfDept: 'Sharmin Akter', budget: 600000 },
        { deptCode: 'QC-01', departmentName: 'Quality Assurance & AQL Testing', headOfDept: 'Farhan Kabir', budget: 250000 },
        { deptCode: 'WHS-01', departmentName: 'Central Raw Material Store', headOfDept: 'Sultan Mahmud', budget: 300000 },
        { deptCode: 'MNT-01', departmentName: 'Plant Maintenance & Engineering', headOfDept: 'Kamrul Hassan', budget: 200000 }
      ]);
    } catch (e) { console.warn('Departments seed:', e.message); }

    // 6. Designations (8 Designations)
    try {
      await Designation.create([
        { desgCode: 'DESG-01', designationTitle: 'Managing Director', grade: 'Executive', baseSalary: 300000 },
        { desgCode: 'DESG-02', designationTitle: 'General Factory Manager', grade: 'Grade A', baseSalary: 180000 },
        { desgCode: 'DESG-03', designationTitle: 'Senior Production Manager', grade: 'Grade A', baseSalary: 120000 },
        { desgCode: 'DESG-04', designationTitle: 'Lead Garment Merchandiser', grade: 'Grade B', baseSalary: 95000 },
        { desgCode: 'DESG-05', designationTitle: 'Quality Control Auditor', grade: 'Grade C', baseSalary: 48000 },
        { desgCode: 'DESG-06', designationTitle: 'Senior Cutting Master', grade: 'Grade C', baseSalary: 55000 },
        { desgCode: 'DESG-07', designationTitle: 'Juki Sewing Machine Operator', grade: 'Grade D', baseSalary: 28000 },
        { desgCode: 'DESG-08', designationTitle: 'Warehouse Store Officer', grade: 'Grade D', baseSalary: 32000 }
      ]);
    } catch (e) { console.warn('Designations seed:', e.message); }

    // 7. Employees (7 Employees)
    let emp1, emp2, emp3, emp4, emp5, emp6;
    try {
      emp1 = await Employee.create({ employeeId: 'EMP-1001', fullName: 'Tanvir Hossain', email: 'tanvir@texflow.com', phone: '01811002233', department: 'Sewing & Production Lines', designation: 'Juki Sewing Machine Operator', joiningDate: '2024-01-15', salary: 28000, gender: 'Male' });
      emp2 = await Employee.create({ employeeId: 'EMP-1002', fullName: 'Rahima Khatun', email: 'rahima@texflow.com', phone: '01711002233', department: 'Quality Assurance & AQL Testing', designation: 'Quality Control Auditor', joiningDate: '2024-02-01', salary: 48000, gender: 'Female' });
      emp3 = await Employee.create({ employeeId: 'EMP-1003', fullName: 'Anisur Rahman', email: 'anis@texflow.com', phone: '01911002233', department: 'Cutting Floor & Spreading', designation: 'Senior Cutting Master', joiningDate: '2023-11-10', salary: 55000, gender: 'Male' });
      emp4 = await Employee.create({ employeeId: 'EMP-1004', fullName: 'Fatema Tuz Zohra', email: 'fatema@texflow.com', phone: '01611002233', department: 'Sewing & Production Lines', designation: 'Juki Sewing Machine Operator', joiningDate: '2024-03-20', salary: 28000, gender: 'Female' });
      emp5 = await Employee.create({ employeeId: 'EMP-1005', fullName: 'Mehedi Hasan', email: 'mehedi@texflow.com', phone: '01511002233', department: 'Central Raw Material Store', designation: 'Warehouse Store Officer', joiningDate: '2024-04-10', salary: 32000, gender: 'Male' });
      emp6 = await Employee.create({ employeeId: 'EMP-1006', fullName: 'Sumaiya Akter', email: 'sumaiya@texflow.com', phone: '01822113344', department: 'Merchandising & Product Development', designation: 'Lead Garment Merchandiser', joiningDate: '2023-08-01', salary: 95000, gender: 'Female' });
    } catch (e) { console.warn('Employees seed:', e.message); }

    // 8. Buyers (5 Buyers)
    let buyer1, buyer2, buyer3, buyer4, buyer5;
    try {
      buyer1 = await Buyer.create({ buyerCode: 'BUY-001', buyerName: 'H&M Global Sourcing', country: 'Sweden', contactPerson: 'Gustav Lind', email: 'gustav@hm-sourcing.se', phone: '+46-8-7965500', paymentTerms: 'LC 90 Days', creditLimit: 1200000 });
      buyer2 = await Buyer.create({ buyerCode: 'BUY-002', buyerName: 'Zara Apparel Group (Inditex)', country: 'Spain', contactPerson: 'Maria Rodriguez', email: 'maria@inditex.com', phone: '+34-981-185300', paymentTerms: 'LC 60 Days', creditLimit: 1500000 });
      buyer3 = await Buyer.create({ buyerCode: 'BUY-003', buyerName: 'Target Corporation USA', country: 'USA', contactPerson: 'David Miller', email: 'david.m@target.com', phone: '+1-612-3046071', paymentTerms: 'LC 60 Days', creditLimit: 2000000 });
      buyer4 = await Buyer.create({ buyerCode: 'BUY-004', buyerName: 'Uniqlo (Fast Retailing)', country: 'Japan', contactPerson: 'Kenji Takahashi', email: 'kenji@fastretailing.co.jp', phone: '+81-3-6865000', paymentTerms: 'LC 45 Days', creditLimit: 1800000 });
      buyer5 = await Buyer.create({ buyerCode: 'BUY-005', buyerName: 'Marks & Spencer UK', country: 'United Kingdom', contactPerson: 'Emma Watson', email: 'emma@marksandspencer.co.uk', phone: '+44-20-79354422', paymentTerms: 'LC 90 Days', creditLimit: 1100000 });
    } catch (e) { console.warn('Buyers seed:', e.message); }

    // 9. Suppliers (4 Suppliers)
    let supplier1, supplier2, supplier3;
    try {
      supplier1 = await Supplier.create({ supplierCode: 'SUP-101', supplierName: 'Apex Yarn & Spinning Mills', category: 'Cotton Yarn & Thread', contactPerson: 'Zakir Hossain', email: 'sales@apexyarn.bd', phone: '+880-2-9988771', leadTimeDays: 10 });
      supplier2 = await Supplier.create({ supplierCode: 'SUP-102', supplierName: 'YKK Button & Zipper Corp', category: 'Trims & Accessories', contactPerson: 'Kenji Sato', email: 'kenji@ykk.com.bd', phone: '+880-2-9988772', leadTimeDays: 14 });
      supplier3 = await Supplier.create({ supplierCode: 'SUP-103', supplierName: 'Envoy Denim Textiles Ltd', category: 'Denim Fabric', contactPerson: 'Taufiq Omar', email: 'orders@envoydenim.com', phone: '+880-2-9883311', leadTimeDays: 12 });
    } catch (e) { console.warn('Suppliers seed:', e.message); }

    // 10. Customers (3 Customers)
    try {
      await Customer.create([
        { customerCode: 'CUST-01', customerName: 'Apex Fashion Outlets', customerType: 'Wholesale Retailer', contactPerson: 'Farhan Kabir', email: 'farhan@apexfashion.com', phone: '01899112233', city: 'Dhaka' },
        { customerCode: 'CUST-02', customerName: 'Gentle Park BD Chain', customerType: 'Domestic Brand', contactPerson: 'Riyad Hossain', email: 'riyad@gentlepark.com', phone: '01799223344', city: 'Dhaka' },
        { customerCode: 'CUST-03', customerName: 'Cats Eye Outlets', customerType: 'Chain Store', contactPerson: 'Saiful Islam', email: 'saiful@catseye.com.bd', phone: '01599334455', city: 'Chittagong' }
      ]);
    } catch (e) { console.warn('Customers seed:', e.message); }

    // 11. Categories (4 Categories)
    let catKnit, catWoven, catOuter, catActive;
    try {
      catKnit = await Category.create({ categoryCode: 'CAT-KNIT', categoryName: 'Knitwear & T-Shirts', description: 'Cotton Single Jersey, Rib, Interlock' });
      catWoven = await Category.create({ categoryCode: 'CAT-WOVEN', categoryName: 'Woven Shirts & Denim', description: 'Denim, Twill, Poplin Styles' });
      catOuter = await Category.create({ categoryCode: 'CAT-OUTER', categoryName: 'Outerwear & Jackets', description: 'Windbreaker, Fleece & Puffer Jackets' });
      catActive = await Category.create({ categoryCode: 'CAT-ACTIVE', categoryName: 'Activewear & Joggers', description: 'Polyester Stretch & French Terry' });
    } catch (e) { console.warn('Categories seed:', e.message); }

    // 12. Products (5 Products)
    let prod1, prod2, prod3, prod4, prod5;
    try {
      prod1 = await Product.create({ sku: 'STY-TSHIRT-01', styleName: 'Men Premium Crewneck T-Shirt', category: 'Knitwear & T-Shirts', categoryRef: catKnit?._id, buyer: 'H&M Global Sourcing', buyerRef: buyer1?._id, season: 'Summer 2026', unitPrice: 4.80, targetFOB: 3.20, sampleStatus: 'Approved' });
      prod2 = await Product.create({ sku: 'STY-DENIM-02', styleName: 'Slim Fit Stretch Denim Jeans', category: 'Woven Shirts & Denim', categoryRef: catWoven?._id, buyer: 'Zara Apparel Group (Inditex)', buyerRef: buyer2?._id, season: 'Fall 2026', unitPrice: 12.50, targetFOB: 8.90, sampleStatus: 'Approved' });
      prod3 = await Product.create({ sku: 'STY-HOODIE-03', styleName: 'Unisex Oversized Heavyweight Fleece Hoodie', category: 'Outerwear & Jackets', categoryRef: catOuter?._id, buyer: 'Target Corporation USA', buyerRef: buyer3?._id, season: 'Winter 2026', unitPrice: 16.80, targetFOB: 11.50, sampleStatus: 'Approved' });
      prod4 = await Product.create({ sku: 'STY-POLO-04', styleName: 'Classic Pique Cotton Polo Shirt', category: 'Knitwear & T-Shirts', categoryRef: catKnit?._id, buyer: 'Uniqlo (Fast Retailing)', buyerRef: buyer4?._id, season: 'Spring 2026', unitPrice: 7.20, targetFOB: 4.90, sampleStatus: 'Approved' });
      prod5 = await Product.create({ sku: 'STY-JOGGER-05', styleName: 'Athletic French Terry Jogger Pants', category: 'Activewear & Joggers', categoryRef: catActive?._id, buyer: 'Marks & Spencer UK', buyerRef: buyer5?._id, season: 'Fall 2026', unitPrice: 10.40, targetFOB: 7.10, sampleStatus: 'Approved' });
    } catch (e) { console.warn('Products seed:', e.message); }

    // 13. Fabrics (4 Fabrics)
    try {
      await Fabric.create([
        { fabricCode: 'FAB-COT-180', fabricName: '100% Cotton Single Jersey', composition: '100% Combed Cotton', gsm: 180, color: 'Navy Blue', unitPricePerYd: 2.75, supplier: 'Apex Yarn & Spinning Mills' },
        { fabricCode: 'FAB-DEN-12OZ', fabricName: 'Stretch Cotton Denim 12oz', composition: '98% Cotton / 2% Elastane', gsm: 340, color: 'Indigo Wash', unitPricePerYd: 4.20, supplier: 'Envoy Denim Textiles Ltd' },
        { fabricCode: 'FAB-TERRY-280', fabricName: 'Cotton French Terry 280GSM', composition: '80% Cotton / 20% Polyester', gsm: 280, color: 'Heather Grey', unitPricePerYd: 3.85, supplier: 'Apex Yarn & Spinning Mills' },
        { fabricCode: 'FAB-PIQUE-220', fabricName: '100% Cotton Pique Knit', composition: '100% Cotton Pique', gsm: 220, color: 'Pure White', unitPricePerYd: 3.10, supplier: 'Apex Yarn & Spinning Mills' }
      ]);
    } catch (e) { console.warn('Fabrics seed:', e.message); }

    // 14. Accessories (4 Accessories)
    try {
      await Accessory.create([
        { itemCode: 'ACC-ZIP-55', itemName: 'YKK Metal Zipper 55cm', accessoryType: 'Zippers', specification: 'Antique Brass Teeth', unit: 'Pcs', unitPrice: 0.45 },
        { itemCode: 'ACC-BTN-20', itemName: 'Engraved Metal Jeans Button 20mm', accessoryType: 'Buttons', specification: 'Nickel Free Silver', unit: 'Pcs', unitPrice: 0.12 },
        { itemCode: 'ACC-LBL-MAIN', itemName: 'Damask Woven Brand Main Label', accessoryType: 'Labels', specification: 'High Density 35mm x 50mm', unit: 'Pcs', unitPrice: 0.08 },
        { itemCode: 'ACC-THREAD-40', itemName: 'Spun Polyester Sewing Thread 40/2', accessoryType: 'Thread', specification: '5000 Yards Cone', unit: 'Cones', unitPrice: 1.85 }
      ]);
    } catch (e) { console.warn('Accessories seed:', e.message); }

    // 15. Warehouses (2 Warehouses)
    let wh1, wh2;
    try {
      wh1 = await Warehouse.create({ warehouseCode: 'WH-MAIN', warehouseName: 'Central Raw Material Store', location: 'Gate 1, DEPZ Savar', capacitySqFt: 85000, manager: 'Sultan Mahmud' });
      wh2 = await Warehouse.create({ warehouseCode: 'WH-GAZIPUR', warehouseName: 'Gazipur Fabric Storage Depot', location: 'Board Bazar, Gazipur', capacitySqFt: 60000, manager: 'Kamal Pasha' });
    } catch (e) { console.warn('Warehouses seed:', e.message); }

    // 16. Stock (4 Stock items)
    try {
      await Stock.create([
        { materialCode: 'MAT-FAB-01', materialName: '100% Cotton Single Jersey (Navy)', type: 'Fabric', warehouse: 'Central Raw Material Store', warehouseRef: wh1?._id, quantity: 45000, unit: 'Yards', reorderLevel: 5000, unitCost: 2.75 },
        { materialCode: 'MAT-DEN-02', materialName: 'Stretch Cotton Denim 12oz (Indigo)', type: 'Fabric', warehouse: 'Gazipur Fabric Storage Depot', warehouseRef: wh2?._id, quantity: 32000, unit: 'Yards', reorderLevel: 4000, unitCost: 4.20 },
        { materialCode: 'MAT-TRIM-02', materialName: 'YKK Brass Zipper 55cm', type: 'Trims', warehouse: 'Central Raw Material Store', warehouseRef: wh1?._id, quantity: 18000, unit: 'Pcs', reorderLevel: 2000, unitCost: 0.45 },
        { materialCode: 'MAT-BTN-03', materialName: 'Engraved Metal Jeans Button 20mm', type: 'Trims', warehouse: 'Central Raw Material Store', warehouseRef: wh1?._id, quantity: 65000, unit: 'Pcs', reorderLevel: 10000, unitCost: 0.12 }
      ]);
    } catch (e) { console.warn('Stock seed:', e.message); }

    // 17. Purchase Orders (3 POs)
    try {
      await PurchaseOrder.create([
        { poNumber: 'PO-2026-0881', supplier: 'Apex Yarn & Spinning Mills', supplierRef: supplier1?._id, orderDate: '2026-07-01', deliveryDate: '2026-07-25', totalAmount: 48500, paymentTerms: 'LC 60 Days' },
        { poNumber: 'PO-2026-0882', supplier: 'YKK Button & Zipper Corp', supplierRef: supplier2?._id, orderDate: '2026-07-05', deliveryDate: '2026-07-28', totalAmount: 18200, paymentTerms: 'LC 30 Days' },
        { poNumber: 'PO-2026-0883', supplier: 'Envoy Denim Textiles Ltd', supplierRef: supplier3?._id, orderDate: '2026-07-10', deliveryDate: '2026-08-05', totalAmount: 76000, paymentTerms: 'LC 60 Days' }
      ]);
    } catch (e) { console.warn('Purchase orders seed:', e.message); }

    // 18. Sales Orders (3 SOs)
    try {
      await SalesOrder.create([
        { soNumber: 'SO-HM-9901', buyer: 'H&M Global Sourcing', buyerRef: buyer1?._id, orderDate: '2026-06-15', shipmentDate: '2026-08-30', totalQty: 100000, totalAmount: 480000 },
        { soNumber: 'SO-ZARA-9902', buyer: 'Zara Apparel Group (Inditex)', buyerRef: buyer2?._id, orderDate: '2026-06-20', shipmentDate: '2026-09-15', totalQty: 60000, totalAmount: 750000 },
        { soNumber: 'SO-TARGET-9903', buyer: 'Target Corporation USA', buyerRef: buyer3?._id, orderDate: '2026-07-01', shipmentDate: '2026-10-10', totalQty: 45000, totalAmount: 756000 }
      ]);
    } catch (e) { console.warn('Sales orders seed:', e.message); }

    // 19. Production Orders (4 Orders)
    try {
      await ProductionOrder.create([
        { orderNo: 'PO-LINE-01', style: 'Men Premium Crewneck T-Shirt', productRef: prod1?._id, quantity: 25000, targetLine: 'Sewing Line 04', startDate: '2026-07-10', endDate: '2026-07-28', cutQuantity: 25000, sewnQuantity: 21500, finishedQuantity: 18000, qcPassQuantity: 17850 },
        { orderNo: 'PO-LINE-02', style: 'Slim Fit Stretch Denim Jeans', productRef: prod2?._id, quantity: 15000, targetLine: 'Sewing Line 07', startDate: '2026-07-15', endDate: '2026-08-05', cutQuantity: 15000, sewnQuantity: 11200, finishedQuantity: 8500, qcPassQuantity: 8450 },
        { orderNo: 'PO-LINE-03', style: 'Unisex Oversized Heavyweight Fleece Hoodie', productRef: prod3?._id, quantity: 12000, targetLine: 'Sewing Line 02', startDate: '2026-07-18', endDate: '2026-08-12', cutQuantity: 12000, sewnQuantity: 6500, finishedQuantity: 4000, qcPassQuantity: 3950 },
        { orderNo: 'PO-LINE-04', style: 'Classic Pique Cotton Polo Shirt', productRef: prod4?._id, quantity: 30000, targetLine: 'Sewing Line 05', startDate: '2026-07-20', endDate: '2026-08-20', cutQuantity: 30000, sewnQuantity: 14000, finishedQuantity: 9500, qcPassQuantity: 9400 }
      ]);
    } catch (e) { console.warn('Production orders seed:', e.message); }

    // 20. BOM (3 BOMs)
    try {
      await BOM.create([
        { bomCode: 'BOM-TSHIRT-01', styleName: 'Men Premium Crewneck T-Shirt', productRef: prod1?._id, fabricCost: 1.85, trimsCost: 0.40, cmCost: 0.95, totalGarmentCost: 3.20 },
        { bomCode: 'BOM-DENIM-02', styleName: 'Slim Fit Stretch Denim Jeans', productRef: prod2?._id, fabricCost: 4.80, trimsCost: 1.60, cmCost: 2.50, totalGarmentCost: 8.90 },
        { bomCode: 'BOM-HOODIE-03', styleName: 'Unisex Oversized Heavyweight Fleece Hoodie', productRef: prod3?._id, fabricCost: 6.50, trimsCost: 2.10, cmCost: 2.90, totalGarmentCost: 11.50 }
      ]);
    } catch (e) { console.warn('BOM seed:', e.message); }

    // 21. Attendance (5 Records)
    try {
      await Attendance.create([
        { employeeId: 'EMP-1001', employeeRef: emp1?._id, employeeName: 'Tanvir Hossain', date: '2026-07-24', checkIn: '08:52 AM', checkOut: '05:05 PM', shift: 'Morning Shift', remarks: 'On Time' },
        { employeeId: 'EMP-1002', employeeRef: emp2?._id, employeeName: 'Rahima Khatun', date: '2026-07-24', checkIn: '08:45 AM', checkOut: '05:10 PM', shift: 'Morning Shift', remarks: 'On Time' },
        { employeeId: 'EMP-1003', employeeRef: emp3?._id, employeeName: 'Anisur Rahman', date: '2026-07-24', checkIn: '08:58 AM', checkOut: '05:00 PM', shift: 'Morning Shift', remarks: 'On Time' },
        { employeeId: 'EMP-1004', employeeRef: emp4?._id, employeeName: 'Fatema Tuz Zohra', date: '2026-07-24', checkIn: '09:12 AM', checkOut: '05:30 PM', shift: 'Morning Shift', remarks: 'Late Arrival' },
        { employeeId: 'EMP-1005', employeeRef: emp5?._id, employeeName: 'Mehedi Hasan', date: '2026-07-24', checkIn: '08:40 AM', checkOut: '05:00 PM', shift: 'Morning Shift', remarks: 'On Time' }
      ]);
    } catch (e) { console.warn('Attendance seed:', e.message); }

    // 22. Leave (2 Applications)
    try {
      await Leave.create([
        { applicationId: 'LV-2026-004', employeeId: 'EMP-1003', employeeName: 'Anisur Rahman', leaveType: 'Casual Leave', startDate: '2026-07-28', endDate: '2026-07-29', daysCount: 2, reason: 'Family Emergency' },
        { applicationId: 'LV-2026-005', employeeId: 'EMP-1006', employeeName: 'Sumaiya Akter', leaveType: 'Annual Leave', startDate: '2026-08-01', endDate: '2026-08-05', daysCount: 5, reason: 'Personal Vacation' }
      ]);
    } catch (e) { console.warn('Leave seed:', e.message); }

    // 23. Payroll (3 Entries)
    try {
      await Payroll.create([
        { payrollId: 'PAY-2026-06', monthYear: 'June 2026', employeeId: 'EMP-1001', employeeName: 'Tanvir Hossain', basicSalary: 28000, allowance: 4000, deductions: 1200, netSalary: 30800 },
        { payrollId: 'PAY-2026-07', monthYear: 'June 2026', employeeId: 'EMP-1002', employeeName: 'Rahima Khatun', basicSalary: 48000, allowance: 6000, deductions: 2000, netSalary: 52000 },
        { payrollId: 'PAY-2026-08', monthYear: 'June 2026', employeeId: 'EMP-1006', employeeName: 'Sumaiya Akter', basicSalary: 95000, allowance: 12000, deductions: 4500, netSalary: 102500 }
      ]);
    } catch (e) { console.warn('Payroll seed:', e.message); }

    // 24. Expenses (3 Factory Expenses)
    try {
      await Expense.create([
        { voucherNo: 'EXP-9901', category: 'Electricity & Factory Utilities', amount: 42000, date: '2026-07-18', approvedBy: 'Mahmudur Rahman', paymentMethod: 'Bank Transfer', notes: 'Monthly Savar DEPZ Factory Power Bill' },
        { voucherNo: 'EXP-9902', category: 'Juki Machine Spare Parts', amount: 15500, date: '2026-07-20', approvedBy: 'Tariqul Islam', paymentMethod: 'Cash', notes: 'Needle & Belt Maintenance Parts' },
        { voucherNo: 'EXP-9903', category: 'Generator Diesel Fuel', amount: 28000, date: '2026-07-22', approvedBy: 'Mahmudur Rahman', paymentMethod: 'Cheque', notes: 'Standby Generator Power Support' }
      ]);
    } catch (e) { console.warn('Expenses seed:', e.message); }

    // 25. Income (2 Income Receipts)
    try {
      await Income.create([
        { receiptNo: 'INC-7001', source: 'H&M Advance LC Drawdown', amount: 240000, date: '2026-07-12', paymentMethod: 'Letter of Credit', notes: '50% Advance for SO-HM-9901' },
        { receiptNo: 'INC-7002', source: 'Zara Export Bill Realization', amount: 375000, date: '2026-07-16', paymentMethod: 'Letter of Credit', notes: 'Export Bill SO-ZARA-9902' }
      ]);
    } catch (e) { console.warn('Income seed:', e.message); }

    // 26. Payments (2 Payment Vouchers)
    try {
      await Payment.create([
        { paymentRef: 'PAY-REF-01', partyName: 'Apex Yarn & Spinning Mills', type: 'PayOut', amount: 48500, date: '2026-07-15', accountName: 'Standard Chartered SCB LC Account', reference: 'LC-9900188' },
        { paymentRef: 'PAY-REF-02', partyName: 'YKK Button & Zipper Corp', type: 'PayOut', amount: 18200, date: '2026-07-19', accountName: 'Standard Chartered SCB LC Account', reference: 'LC-9900192' }
      ]);
    } catch (e) { console.warn('Payments seed:', e.message); }

    // 27. Accounts (Chart of Accounts - 4 Records)
    try {
      await Account.create([
        { voucherNo: 'ACC-1001', category: 'Cash in Hand & Bank Accounts', amount: 850000, date: '2026-07-01', approvedBy: 'Mahmudur Rahman' },
        { voucherNo: 'ACC-1002', category: 'Accounts Receivable (Buyers LC)', amount: 1250000, date: '2026-07-05', approvedBy: 'Mahmudur Rahman' },
        { voucherNo: 'ACC-1003', category: 'Accounts Payable (Material Vendors)', amount: 420000, date: '2026-07-10', approvedBy: 'Mahmudur Rahman' },
        { voucherNo: 'ACC-1004', category: 'Factory Plant & Equipment Assets', amount: 3500000, date: '2026-07-15', approvedBy: 'Apon Khan' }
      ]);
    } catch (e) { console.warn('Accounts seed:', e.message); }

    // 28. Invoices (2 Commercial Invoices)
    try {
      await Invoice.create([
        { invoiceNo: 'INV-2026-441', buyerName: 'H&M Global Sourcing', issueDate: '2026-07-15', dueDate: '2026-08-15', amount: 240000, taxAmount: 12000, grandTotal: 252000 },
        { invoiceNo: 'INV-2026-442', buyerName: 'Zara Apparel Group (Inditex)', issueDate: '2026-07-18', dueDate: '2026-08-18', amount: 375000, taxAmount: 18750, grandTotal: 393750 }
      ]);
    } catch (e) { console.warn('Invoices seed:', e.message); }

    // 29. Shipments (2 Export Shipments)
    try {
      await Shipment.create([
        { exportInvoiceNo: 'EXP-INV-8801', buyer: 'H&M Global Sourcing', destinationPort: 'Port of Gothenburg, Sweden', vesselName: 'Maersk Horizon v.402', etd: '2026-08-28', containerQty: 4, totalPcs: 100000 },
        { exportInvoiceNo: 'EXP-INV-8802', buyer: 'Zara Apparel Group (Inditex)', destinationPort: 'Port of Valencia, Spain', vesselName: 'MSC Express v.901', etd: '2026-09-10', containerQty: 3, totalPcs: 60000 }
      ]);
    } catch (e) { console.warn('Shipments seed:', e.message); }

    // 30. Notifications (3 System Notifications)
    try {
      await Notification.create([
        { title: 'System Boot Completed', message: 'Garments ERP System booted with MongoDB Change Stream sync.', type: 'info', recipientRole: 'All' },
        { title: 'PO Production Target Reached', message: 'PO-LINE-01 reached 21,500 pcs sewn output today.', type: 'success', recipientRole: 'All' },
        { title: 'Raw Material Low Stock Warning', message: 'Stretch Cotton Denim 12oz reaching reorder threshold.', type: 'warning', recipientRole: 'All' }
      ]);
    } catch (e) { console.warn('Notifications seed:', e.message); }

    // 31. AuditLogs (2 Security Audit Logs)
    try {
      await AuditLog.create([
        { action: 'SYSTEM_INITIALIZATION', collectionName: 'All', performedBy: 'System Admin', details: 'Extensive Garments ERP fake dataset populated across all 30 UI routes.' },
        { action: 'USER_LOGIN', collectionName: 'Users', performedBy: 'Apon Khan (Super Admin)', details: 'Logged in from IP 127.0.0.1 via Corporate Web Portal.' }
      ]);
    } catch (e) { console.warn('AuditLogs seed:', e.message); }

    console.log('✅ Garments ERP database successfully seeded with fake dataset across ALL 30 UI routes!');
  } catch (error) {
    console.error(`❌ Database Seeding Error: ${error.message}`);
  }
};
