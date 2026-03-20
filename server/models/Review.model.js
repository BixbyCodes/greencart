import mongoose from "mongoose";
const reviewSchema = new mongoose.Schema({
    product :{
          type:mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required:true, 
    },
    buyer:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "User",
        required:true
    },

    order:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "Order",
        required:true
    },
    rating:{
      type:Number,
        required:true
    },
    comment:{
type:String,
        required:true
    },
    photos:{
type:[String],
        required:true
    },





}, { timestamps: true })

const Review = mongoose.model("Review", reviewSchema)
export default Review