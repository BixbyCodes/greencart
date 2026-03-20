import mongoose from "mongoose";
const orderSchema = new mongoose.Schema({
    buyer:{
       type: mongoose.Schema.Types.ObjectId,
ref: "User"

    },
    items: [
    {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        quantity: { type: Number, required: true },
        price: { type: Number, required: true }
    }
],
    totalPrice:{
 type:Number,
         required:true,

    },
    deliveryAddress: {
    street: String,
    city: String,
    pincode: String,
    phone: String
},
    status: {
    type: String,
    enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
    default: "pending"
},
    paymentMethos:{
 type:String,
         required:true,

    },
    isPaid:{
 type:Boolean,
         required:true,

    },
  
},{ timestamps: true })

const Order = mongoose.model("Order", orderSchema)
export default Order