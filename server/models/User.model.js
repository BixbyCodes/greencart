import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: false  // Google users won't have password
    },
    googleId: {
        type: String,
        required: false  // only for Google OAuth users
    },
    role: {
        type: String,
        enum: ["buyer", "seller", "admin"],
        default: "buyer"
    },
    profilePhoto: {
        type: String,  // Cloudinary URL
        default: ""
    },
    treesPlanted: {
        type: Number,
        default: 0
    },
    carbonSaved: {
        type: Number,
        default: 0
    },
    plasticAvoided: {
        type: Number,
        default: 0
    },
    greenPoints: {
        type: Number,
        default: 0
    },
    isSellerApproved: {
        type: Boolean,
        default: false
    },
    addresses: [String]
}, { timestamps: true })

const User = mongoose.model("User", userSchema)
export default User