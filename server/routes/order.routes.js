import express from "express"
import verifyToken from "../middleware/auth.middleware.js"
import { placeOrder, getUserOrders, getOrderById, updateOrderStatus } from "../controllers/order.controller.js"

const router = express.Router()

router.post("/", verifyToken, placeOrder)
router.get("/", verifyToken, getUserOrders)
router.get("/:id", verifyToken, getOrderById)
router.put("/:id/status", verifyToken, updateOrderStatus)

export default router