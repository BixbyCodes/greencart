import express from "express" 
import verifyToken from "../middleware/auth.middleware.js"

import { registerUser, loginUser } from "../controllers/auth.controller.js"
const router = express.Router()

router.post("/register", registerUser )
router.post("/login", loginUser)

export default router