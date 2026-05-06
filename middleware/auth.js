const jwt=require("jsonwebtoken");
require("dotenv").config();
const protect=async(req,res,next)=>{
const token=req.header('Authorization').split(" ")[1];
if(!token){
    res.status(403).json({message:"access denied"});

}
jwt.verify(token,process.env.JWT_SECRET,(err)=>{
    if(err){
        res.status(403).json({message:"Invalid or expired token"})
    
    }
    next();
})
}
module.exports={protect};