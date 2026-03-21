import express from "express"
import verifyToken from "../middleware/auth.middleware.js"
import { addReview, getProductReviews } from "../controllers/review.controller.js"

const router = express.Router()

router.post("/:productId", verifyToken, addReview)
router.get("/:productId", getProductReviews)

export default router