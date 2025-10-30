import mongoose from "mongoose";

const lostItemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: true
    },
    description: {
        type: String,
    },
    dateLost: {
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
    lostItemImage: {
        type: String,
        required: true
    }
  }, { timestamps: true });

export const LostItem = mongoose.model("LostItem", lostItemSchema);
