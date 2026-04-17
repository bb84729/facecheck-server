import mongoose, { Schema, Document, Types } from "mongoose";

export interface IEmployee extends Document {
  name: string;
  employeeId: string;
  department?: string;
  faceDescriptors: number[][];
  user: Types.ObjectId;
}

const EmployeeSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    employeeId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    department: {
      type: String,
      trim: true,
    },
    faceDescriptors: {
      type: [[Number]],
      default: [],
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model<IEmployee>("Employee", EmployeeSchema);
