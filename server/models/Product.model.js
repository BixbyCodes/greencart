import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
        price:{
        type:Number,
        required:true
    },
       category: {
    type: String,
    enum: ["home", "personal-care", "food", "stationery"]
},
      images:{
        type:[String],
        required:true
    },
    seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
},
    stock:{
        type:Number,
        required:true
    },
        ecoScore:{
        type:Number,
        required:true
    },
         certification:{
        type:[String],
        required:true
    },
        treesPlanted:{
        type:Number,
        required:true
    },
        carbonSaved:{
        type:Number,
        required:true
    },
         isApproved:{
        type:Boolean,
        default: false
    },
         avgrating:{
        type:Number,
        default: 0
    },
        totalReviwe:{
        type:Number,
        default: 0
    },
},{ timestamps: true })

const Product = mongoose.model("Product", productSchema)
export default Product