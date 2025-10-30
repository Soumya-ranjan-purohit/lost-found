import { LostItem } from "../models/lostItem.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

// @desc    Create a new lost item
// @route   POST /api/lost-items
// @access  Public
export const createLostItem = async (req, res) => {
  try {
    const { itemName, description, dateLost, category, location, contact } = req.body;

    if (!itemName || !dateLost || !category || !location || !contact) {
      return res.status(400).json({ message: "Please fill all required fields." });
    }

    // 🔹 Check if image file is uploaded
    const localPath = req.file?.path;
    if (!localPath) {
      return res.status(400).json({ message: "Image file is required." });
    }

    // 🔹 Upload image to Cloudinary
    const uploadedImage = await uploadOnCloudinary(localPath);
    if (!uploadedImage) {
      return res.status(500).json({ message: "Image upload failed." });
    }

    // 🔹 Create a new LostItem entry in DB
    const newItem = new LostItem({
      itemName,
      description,
      dateLost,
      category: category.toLowerCase(),
      location,
      contact,
      lostItemImage: uploadedImage.secure_url, // ✅ Cloudinary image URL
    });

    await newItem.save();

    res.status(201).json({
      message: "Lost item reported successfully!",
      item: newItem,
    });
  } catch (error) {
    console.error("Error posting lost item:", error);
    res.status(500).json({ message: "Server error. Could not post item." });
  }
};

// @desc    Get all lost items
// @route   GET /api/lost-items
// @access  Public
export const getAllLostItems = async (req, res) => {
  try {
    const items = await LostItem.find().sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (error) {
    console.error("Error fetching lost items:", error);
    res.status(500).json({ message: "Server error. Could not fetch items." });
  }
};

// @desc    Get lost items by category
// @route   GET /api/lost-items/category/:category
// @access  Public
export const getLostItemsByCategory = async (req, res) => {
  try {
    const { category } = req.params;

    if (!category) {
      return res.status(400).json({ message: "Category parameter is required." });
    }

    // Normalize category input to lowercase (to match how you store it)
    const formattedCategory = category.toLowerCase();

    const items = await LostItem.find({ category: formattedCategory }).sort({ createdAt: -1 });

    if (items.length === 0) {
      return res.status(404).json({ message: `No lost items found in category '${category}'.` });
    }

    res.status(200).json(items);
  } catch (error) {
    console.error("Error fetching lost items by category:", error);
    res.status(500).json({ message: "Server error. Could not fetch items." });
  }
};
// @desc    Get all found items
// @route   GET /api/v1/found
// @access  Public
export const getAllFoundItems = async (req, res) => {
  try {
    const items = await FoundItem.find().sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (error) {
    console.error("Error fetching found items:", error);
    res.status(500).json({ message: "Server error. Could not fetch found items." });
  }
};
