import jwt from "jsonwebtoken"


 function verifyToken(req, res, next){
const token = req.headers.authorization
if(!token){
   return res.status(401).json({ message: "Unauthorized" })
}else {
    try{
              
   const decoded = jwt.verify(token, process.env.JWT_SECRET)
req.user = decoded
next()
    }catch (e){
        return res.status(401).json({ message: "Unauthorized" })
    }

}
}
export default verifyToken;