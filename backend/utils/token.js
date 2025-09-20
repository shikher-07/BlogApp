const jwt=require("jsonwebtoken")
require("dotenv").config()

const generateToken=async (payload)=>{
    let token=await jwt.sign(payload,process.env.JWT_SECRET)
    return token
}

const verifyJWT=async (token)=>{
    try{
    let valid=await jwt.verify(token,"mysecretkey")// valid contains payload if token exists
    return valid
    }catch {
        return false
    }
}
module.exports={generateToken,verifyJWT}