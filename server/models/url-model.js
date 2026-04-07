import { Schema, model } from "mongoose";

const urlSchema = new Schema(
  {
    originalUrl: {
      type: String,
      required: true,
    },
    shortCode: {
      type: String,
      required: true,
      unique: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    clicks: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

export const URL = new model("Url", urlSchema);
