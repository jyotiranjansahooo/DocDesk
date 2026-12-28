import mongoose, { Schema, Document, Types } from "mongoose";

// Doctor verification status
export type DoctorStatus = "pending" | "approved" | "rejected" | "suspended";

// Qualification interface
export interface IDoctorQualification {
  degree: string;
  institution: string;
  completionYear: number;
}

// Clinic address interface
export interface IDoctorAddress {
  clinicName: string;
  addressLine: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

// Doctor interface
export interface IDoctor extends Document {
  user: Types.ObjectId;

  specialization: string;
  qualifications: IDoctorQualification[];

  experienceYears: number;
  consultationFee: number;

  bio: string;
  languages: string[];

  clinic: IDoctorAddress;

  status: DoctorStatus;
  isAcceptingPatients: boolean;

  rating: number;
  totalReviews: number;

  createdAt: Date;
  updatedAt: Date;
}

// Qualification schema
const qualificationSchema = new Schema<IDoctorQualification>(
  {
    degree: {
      type: String,
      required: true,
      trim: true,
    },
    institution: {
      type: String,
      required: true,
      trim: true,
    },
    completionYear: {
      type: Number,
      required: true,
    },
  },
  { _id: false },
);

// Clinic address schema
const doctorAddressSchema = new Schema<IDoctorAddress>(
  {
    clinicName: {
      type: String,
      required: true,
      trim: true,
    },
    addressLine: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    state: {
      type: String,
      required: true,
      trim: true,
    },
    postalCode: {
      type: String,
      required: true,
      trim: true,
    },
    country: {
      type: String,
      required: true,
      trim: true,
      default: "India",
    },
  },
  { _id: false },
);

// Doctor schema
const doctorSchema = new Schema<IDoctor>(
  {
    // Reference to the main User collection
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    specialization: {
      type: String,
      required: true,
      trim: true,
    },

    qualifications: {
      type: [qualificationSchema],
      required: true,
      validate: {
        validator: (value: IDoctorQualification[]) => value.length > 0,
        message: "At least one qualification is required",
      },
    },

    experienceYears: {
      type: Number,
      required: true,
      min: 0,
      max: 70,
    },

    consultationFee: {
      type: Number,
      required: true,
      min: 0,
    },

    bio: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },

    languages: {
      type: [String],
      required: true,
      validate: {
        validator: (value: string[]) => value.length > 0,
        message: "At least one language is required",
      },
    },

    clinic: {
      type: doctorAddressSchema,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "suspended"],
      default: "pending",
      required: true,
    },

    isAcceptingPatients: {
      type: Boolean,
      default: true,
    },

    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    totalReviews: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  },
);

// Indexes
doctorSchema.index({ specialization: 1, status: 1 });
doctorSchema.index({ "clinic.city": 1, status: 1 });

const Doctor = mongoose.model<IDoctor>("Doctor", doctorSchema);

export default Doctor;
