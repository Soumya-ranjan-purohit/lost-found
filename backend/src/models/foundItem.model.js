import mongoose from "mongoose";

const foundItemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: true
    },
    description: {
        type: String,
    },
    datefound: {
        type: Date,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    contact: {
        type: String,
        required: true
    },
    foundItemImage: {
        type: String,
        required: true
    }
  }, { timestamps: true });

export const FoundItem = mongoose.model("FoundItem", foundItemSchema);
