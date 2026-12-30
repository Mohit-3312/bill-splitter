import mongoose from "mongoose";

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
      type: String,
      required: true,
      trim: true,
    },
    amount: {
      type: Number,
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
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        percentage: { type: Number, default: 0 },
        amountOwed: { type: Number, required: true, min: 0 },
      },
    ],
    isSettlement: {
      type: Boolean,
      required: true,
      default: false,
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
