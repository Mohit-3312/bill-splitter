import mongoose from "mongoose";

const groupSchema = new mongoose.Schema(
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
      enum: ["ITEMIZED", "GROUP_RATIOS"],
      default: "ITEMIZED",
    },
    groupRatios: [
      {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        percentage: { type: Number, min: 0, max: 100 },
      },
    ],
    status: {
      type: String,
      enum: ["ACTIVE", "COMPLETED"],
      default: "ACTIVE",
    },
    pendingMembers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true },
);

export default mongoose.model("Group", groupSchema);
