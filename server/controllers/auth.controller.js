import bcryptjs from "bcryptjs" 
import jwt from "jsonwebtoken"

import User from "../models/User.model.js"
export const registerUser = async (req, res) => 
{
  const { name, email, password } = req.body;
  
  const existingUser = await User.findOne({ email })

if(existingUser){
    res.json({ message: "User already exists" })
} else {
   const hashedPassword = await bcryptjs.hash(password, 10)
  await User.create({ name, email, password: hashedPassword })
    res.json({ message: "User registered" })
}


};
export const loginUser = async (req, res) => {
  const { email, password } = req.body;
const user = await User.findOne({ email })
if(!user){
    return res.json({ message: "User not found" })
}
const isPasswordCorrect = await bcryptjs.compare(password, user.password)
if(!isPasswordCorrect){
    return res.json({ message: "Wrong password" })
}else{
  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
)
res.json({ 
    message: "Login successful",
    token 
})
}

}

