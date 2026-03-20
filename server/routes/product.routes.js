import verifyToken from "../middleware/auth.middleware.js"
import express from "express" 
import { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct } from "../controllers/product.controller.js"
const router = express.Router()
router.get("/", getAllProducts )
router.get("/:id", getProductById )
router.post("/", verifyToken, createProduct)
router.put("/:id",verifyToken, updateProduct)
router.delete("/:id", verifyToken,deleteProduct )


export default router