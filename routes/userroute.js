const express=require("express");
const userrouter=express.Router();
const {register,login,getuser,getuserbyid,updateuser,deleteuser}=require("../controllers/usercontroller");
const {protect}=require("../middleware/auth")
userrouter.post("/register",register)
userrouter.post("/login",login)
userrouter.get("/getuser",protect,getuser)
userrouter.get("/getuseradmin",getuser)
userrouter.get("/getuserbyid/:id",protect,getuserbyid);
userrouter.put("/updateuser/:id",protect,updateuser);
userrouter.delete("/deleteuser/:id",protect,deleteuser);

module.exports=userrouter;