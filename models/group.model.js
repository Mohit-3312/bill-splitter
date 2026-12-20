import mongoose from "mongoose";
import User from "./user.model.js";

const groupModel = new mongoose.Schema(
  {
    groupName: {
      type: String,
      required: true,
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    splitMode: {
      type: String,
      enum: ["ITEMIZED", [GROUP_RATIO]],
      default: "ITEMIZED",
    },
    groupRatios: [
      {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        percantage: { type: Number, min: 0, max: 100 },
      },
    ],
    status: {
      type: String,
      enum: ["ACTIVE", "COMPLETED"],
      default: "ACTIVE",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Group", groupModel);
