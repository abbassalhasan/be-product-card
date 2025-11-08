import { Router } from "express";
import {
  getAllProducts,
  getProductById,
  getProductsByCategory,
  createProduct,
} from "../controllers/product.js";

const router = Router();

router.get("/", getAllProducts);
router.get("/search", getProductsByCategory);
router.get("/:id", getProductById);
router.post("/", createProduct);
export default router;
