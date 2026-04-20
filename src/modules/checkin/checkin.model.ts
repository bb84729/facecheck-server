import mongoose, { Schema, Document, Types } from "mongoose";

export interface ICheckin extends Document {
  employee: Types.ObjectId;
  user: Types.ObjectId;
  type: "in" | "out";
  timestamp: Date;
  createdAt: Date;
  updatedAt: Date;
}

const CheckinSchema: Schema = new Schema(
  {
    employee: {
      type: Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["in", "out"],
      required: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model<ICheckin>("Checkin", CheckinSchema);
