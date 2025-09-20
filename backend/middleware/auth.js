const { verifyJWT } = require("../utils/token")
const verifyUser=async (req,res,next)=>{
    // console.log(req.headers.authorization);
    const token=req.headers.authorization.split(" ")[1]
    if(!token)
    {
        return res.status(400).json({success:false,message:"please signin"})
    }
    try{
        let decodeduser=await verifyJWT(token)
        if(!decodeduser)
        {
            res.status(400).json({success:false,message:"please signin2"})
        }
        req.user=decodeduser.id
        req.tok=token
        // console.log("hello");
        next()
    }catch(err)
    {
        return res.status(400).json({success:false,message:"token missing"})
    }
}

module.exports=verifyUser