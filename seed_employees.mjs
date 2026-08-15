import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from './src/models/User.js';

dotenv.config();

const MONGO_URI = process.env.MONGODB_URI;

if (!MONGO_URI) {
  console.error("MONGODB_URI is not defined in env!");
  process.exit(1);
}

const departments = ["Front Office", "Housekeeping", "Food & Beverage", "Kitchen", "Maintenance", "Sales & Marketing", "HR", "Finance"];
const designations = {
  "Front Office": ["Front Desk Officer", "Reservation Agent", "Bell Desk Attendant"],
  "Housekeeping": ["Room Attendant", "Laundry Attendant", "Public Area Attendant"],
  "Food & Beverage": ["Waiter", "Hostess", "Bartender", "F&B Executive"],
  "Kitchen": ["Commi I", "Commi II", "Helper", "Kitchen Porter"],
  "Maintenance": ["Electrician", "Plumber", "HVAC Technician"],
  "Sales & Marketing": ["Sales Executive", "Marketing Assistant"],
  "HR": ["HR Executive", "HR Assistant"],
  "Finance": ["Accounts Officer", "Cashier"]
};
const branches = ["Main Resort", "Lakeside Wing", "Beachfront Annex"];
const statuses = ["active", "active", "active", "on-leave", "inactive"];

const firstNames = ["Rahim", "Karim", "Abul", "Kamal", "Selina", "Nasrin", "Farhana", "Jamil", "Arif", "Sajid", "Rina", "Mina", "Tania", "Asif", "Zahid", "Nabil", "Tasnim", "Fahad", "Imran", "Hasan"];
const lastNames = ["Uddin", "Chowdhury", "Rahman", "Islam", "Khan", "Ahmed", "Hasan", "Ali", "Sarker", "Patwary"];

const seed = async () => {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGO_URI, {
      connectTimeoutMS: 10000,
      serverSelectionTimeoutMS: 10000,
    });
    console.log("Connected successfully.");
    console.log("Clearing old fake employees (email != sadatcse@gmail.com)...");
    await User.deleteMany({ email: { $ne: "sadatcse@gmail.com" } });

    const usersToCreate = [];
    for (let i = 1; i <= 20; i++) {
      const fn = firstNames[i - 1] || `Staff-${i}`;
      const ln = lastNames[Math.floor(Math.random() * lastNames.length)];
      const fullName = `${fn} ${ln}`;
      const email = `${fn.toLowerCase()}.${ln.toLowerCase()}.${i}@chayatol.com`;
      const dept = departments[Math.floor(Math.random() * departments.length)];
      const deptDesignations = designations[dept];
      const desig = deptDesignations[Math.floor(Math.random() * deptDesignations.length)];
      const branch = branches[Math.floor(Math.random() * branches.length)];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      
      const empId = `EMP-${1000 + i}`;
      const mobile = `017${Math.floor(10000000 + Math.random() * 90000000)}`;
      const nid = `${Math.floor(1000000000 + Math.random() * 9000000000)}`;
      const emergency = `018${Math.floor(10000000 + Math.random() * 90000000)}`;
      const salary = Math.floor(15000 + Math.random() * 35000);
      const role = i <= 3 ? "manager" : "staff";
      const joiningDate = new Date(Date.now() - Math.floor(Math.random() * 365 * 24 * 60 * 60 * 1000));

      usersToCreate.push({
        name: fullName,
        email: email,
        password: "password123",
        role: role,
        mobileNumber: mobile,
        department: dept,
        status: status,
        employeeId: empId,
        nid: nid,
        presentAddress: `${Math.floor(1 + Math.random() * 50)}/A, Road ${Math.floor(1 + Math.random() * 15)}, Sector ${Math.floor(1 + Math.random() * 14)}, Uttara, Dhaka`,
        permanentAddress: `Village: Shanti Pur, P.O: Happy Bazar, Upazila: Sadar, District: Comilla`,
        joiningDate: joiningDate,
        branch: branch,
        designation: desig,
        reportingAuthority: i <= 3 ? "General Manager" : "Resort Manager",
        salary: salary,
        emergencyContact: emergency,
        photo: `https://api.dicebear.com/7.x/avataaars/svg?seed=${fn}`,
        documents: [
          { name: "CV.pdf", url: "https://example.com/files/cv.pdf" },
          { name: "NID_Copy.pdf", url: "https://example.com/files/nid.pdf" }
        ]
      });
    }

    console.log(`Inserting 20 fake employees...`);
    for (const u of usersToCreate) {
      const newUser = new User(u);
      await newUser.save();
    }
    console.log("✅ Seeding complete successfully!");
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
};

seed();
