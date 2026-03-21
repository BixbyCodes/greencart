
import express from "express";
import dotenv from "dotenv"
import connectDB from "./connectDatabase.js"
import cors from "cors"
import authRoutes from "./routes/auth.routes.js"
import productRoutes from "./routes/product.routes.js"
import cartRoutes from "./routes/cart.routes.js"
import orderRoutes from "./routes/order.routes.js"
import reviewRoutes from "./routes/review.routes.js"

dotenv.config()
const app = express();
app.use(cors({
    origin: "*"
}))
// we are using cors to get the value from the frontend
app.use(express.json())
app.use("/api/products", productRoutes)
app.use("/api/auth", authRoutes)
app.use("/api/cart", cartRoutes)
app.use("/api/order",orderRoutes)
app.use("/api/reviews", reviewRoutes)
connectDB()

// process.env.PORT is .env.value is present thn take that if not then take 5000
const PORT = process.env.PORT || 5000
app.listen(PORT,() =>{
    console.log("System is runing");
})