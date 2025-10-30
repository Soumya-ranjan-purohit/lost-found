import { Router } from "express";
import {createLostItem, getAllLostItems, getLostItemsByCategory } from "../controllers/lostItem.controller.js";
import { upload } from "../middlewares/multer.middleware.js";

const router = Router()

router.post("/post-lost-item", upload.single("lostItemImage"), createLostItem);
router.route("/").get(getAllLostItems)
router.route("/category/:category").get(getLostItemsByCategory)




export default router