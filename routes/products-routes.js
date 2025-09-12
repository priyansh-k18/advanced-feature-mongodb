import express from "express";
import { getAllCategorySamplePrice, getCategoryDetails, insertSampleProducts } from "../controllers/product-controller.js";
const router = express.Router();


router.post('/add', insertSampleProducts);
router.get('/average-price', getAllCategorySamplePrice)
router.get('/category-details',getCategoryDetails)

export default router;