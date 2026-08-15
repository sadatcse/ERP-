import mongoose from "mongoose";
import bcrypt from "bcryptjs";
const { Schema } = mongoose;

const UserSchema = Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide user name"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Please provide an email"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Please provide a password"],
    },
    photo: {
      type: String,
      default: "",
    },
    role: {
      type: String,
      required: true,
    },
    mobileNumber: {
      type: String,
      required: [true, "Please provide mobile number"],
    },
    department: {
      type: String,
      default: "General",
    },
    status: {
      type: String,
      enum: ["active", "inactive", "on-leave"],
      default: "active",
    },
    employeeId: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },
    nid: {
      type: String,
      trim: true,
    },
    presentAddress: {
      type: String,
      trim: true,
    },
    permanentAddress: {
      type: String,
      trim: true,
    },
    joiningDate: {
      type: Date,
    },
    branch: {
      type: String,
      trim: true,
    },
    designation: {
      type: String,
      trim: true,
    },
    reportingAuthority: {
      type: String,
      trim: true,
    },
    salary: {
      type: Number,
    },
    emergencyContact: {
      type: String,
      trim: true,
    },
    documents: [
      {
        name: { type: String, trim: true },
        url: { type: String, trim: true },
      }
    ],

  },
  { timestamps: true }
);

UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    if (typeof next === "function") next();
    return;
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  if (typeof next === "function") next();
});

UserSchema.methods.comparePassword = async function (enteredPassword) {
  if (!this.password) return false;
  return bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.models.User || mongoose.model("User", UserSchema);
export default User;
