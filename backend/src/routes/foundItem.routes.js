import express from "express";
import {
  createFoundItem,
  searchFoundItems,
  getFoundItemsByCategory,
  getAllFoundItems, // ✅ Add this import
} from "../controllers/foundItem.controller.js";
import { upload } from "../middlewares/multer.middleware.js";

const router = express.Router();

router.get("/", getAllFoundItems);
router.post("/post-found-item", upload.single("foundItemImage"), createFoundItem);
router.get("/search", searchFoundItems);
router.get("/category/:category", getFoundItemsByCategory);

export default router;
