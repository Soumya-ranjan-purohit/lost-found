import { FoundItem } from "../models/foundItem.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

// @desc    Create a new found item
// @route   POST /api/found-items
// @access  Public
export const createFoundItem = async (req, res) => {
  try {
    const {
      itemName,
      description,
      datefound,
      category,
      location,
      contact
    } = req.body;

    // Validation
    if (!itemName || !datefound || !category || !location || !contact) {
      return res.status(400).json({ message: "Please provide all required fields." });
    }

    const formattedCategory = category.toLowerCase();

    // Handle image upload - FIXED: use req.file instead of req.files
    const foundItemImageLocalPath = req.file?.path;
    if (!foundItemImageLocalPath) {
      return res.status(400).json({ message: "Found item image is required." });
    }

    const image = await uploadOnCloudinary(foundItemImageLocalPath);
    if (!image) {
      return res.status(400).json({ message: "Error uploading image. Try again." });
    }

    // Create and save new found item
    const newFoundItem = new FoundItem({
      itemName,
      description,
      datefound,
      category: formattedCategory,
      location,
      contact,
      foundItemImage: image.url
    });

    const savedItem = await newFoundItem.save();

    res.status(201).json({
      message: "Found item posted successfully.",
      item: savedItem
    });
  } catch (error) {
    console.error("Error posting found item:", error);
    res.status(500).json({ message: "Server error. Could not post item." });
  }
};

// @desc    Search found items by filters (category, city, state)
// @route   GET /api/found-items/search
// @access  Public
export const searchFoundItems = async (req, res) => {
  try {
    const { category, city, state } = req.query;

    const query = {};
    if (category) query.category = category.toLowerCase();
    if (city) query["location.city"] = city;
    if (state) query["location.state"] = state;

    const results = await FoundItem.find(query).sort({ createdAt: -1 });

    if (results.length === 0) {
      return res.status(404).json({ message: "No found items match the search criteria." });
    }

    res.status(200).json(results);
  } catch (error) {
    console.error("Error searching found items:", error);
    res.status(500).json({ message: "Server error. Could not search items." });
  }
};

// @desc    Get found items by category
// @route   GET /api/found-items/category/:category
// @access  Public
export const getFoundItemsByCategory = async (req, res) => {
  try {
    const { category } = req.params;

    if (!category) {
      return res.status(400).json({ message: "Category parameter is required." });
    }

    const formattedCategory = category.toLowerCase();
    const items = await FoundItem.find({ category: formattedCategory }).sort({ createdAt: -1 });

    if (items.length === 0) {
      return res.status(404).json({ message: `No found items in category '${category}'.` });
    }

    res.status(200).json(items);
  } catch (error) {
    console.error("Error fetching found items by category:", error);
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
