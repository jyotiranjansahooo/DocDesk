import mongoose, { Schema, Document, Types } from "mongoose";

export type userRole = "user" | "doctor" | "admin";

export interface IUser extends Document {
  name: string;
  email: string;
  phone: Number;
  password: string;
  role: userRole;
  avatar?: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: { type: Number, required: true, unique: true, trim: true },
    password: {
      type: String,
      required: true,
      trim: true,
      minlength: 6,
      maxlength: 8,
    },
    role: { type: String, default: "user" },
    avatar: {
      type: String,
      default: "",
    },

    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    isPhoneVerified: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },

    lastLogin: {
      type: Date,
    },
  },
  { timestamps: true },
);

const User= mongoose.model<IUser>("user", userSchema);

export default User;