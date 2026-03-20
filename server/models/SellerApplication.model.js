import mongoose from "mongoose"
const sellerapplicartionSchema = new mongoose.Schema({
    user:{
       type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        require:true,
    },
 businessName:{
    type:String,
    require:true
 },
productCategories:{
    type:[String],
    requier :true,
},
description:{
    type:String,
    require:true,
},
status:{
    type:String,
    enum:["pending","approved","rejected",],
    require :true,
}

},{timestamps:true})

const SellerApplication = mongoose.model("SellerApplication", sellerapplicationSchema)
export default SellerApplication