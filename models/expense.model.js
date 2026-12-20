import mongoose from "mongoose";
import Group from "./group.model.js";
import User from "./user.model.js";

const expenseSchema = new mongoose.Schema(
  {
    groupId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "Group",
    },
    paidBy: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    description: {
      type: true,
      required: true,
      trim: true,
    },
    amound: {
      type: true,
      required: true,
      min: 0,
    },
    splitType: {
      type: String,
      enum: ["EQUAL", "PERCENTAGE", "EXACT"],
      default: "EQUAL",
    },
    splits: [
      {
        userId: {
          type: mongoose.Schema.Type.ObjeectId,
          ref: "User",
          required: true,
        },
        percentage: { type: Number, default: 0 },
        amountOwed: { type: Number, required: true, min: 0 },
      },
    ],
    isSettlement: {
      type: Bollean,
      reuiqred: true,
    },
    editLogs: [
      {
        editedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        editedAt: { type: Date, default: Date.now },
        changeSummary: { type: String, required: true },
      },
    ],
  },
  { timestamps: true },
);

export default mongoose.model("Expense", expenseSchema);
