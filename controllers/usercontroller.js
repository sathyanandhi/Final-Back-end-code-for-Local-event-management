const user=require("../models/user");
const asynchandler=require("express-async-handler")
const jwt=require("jsonwebtoken");
require("dotenv").config();
const bcrypt=require("bcryptjs");
//register
const register=asynchandler(async(req,res)=>{
    const {name,email,password,phonenumber,address}=req.body;
    if(!name || !email || !password || !phonenumber || !address){
        res.status(400);
        throw Error("please fill all the fields");
            }
// user already registerd
const userexists=await user.findOne({email:email});
if(userexists){
    res.status(400);
    throw Error("User already exists")
    }
//password hashing
const saltconfig=parseInt(process.env.SALT);
salt=await bcrypt.genSalt(saltconfig);
console.log(salt);

const hashedpassword=await bcrypt.hash(password,salt);
console.log(hashedpassword)
console.log(password);
//save
const userdet=await user.create({
    name:name,
    email:email,
    password:hashedpassword,
    address:address,
    phonenumber:phonenumber
})
if(userdet){
    res.status(200).json({
        _id:userdet.id,
        name:userdet.name,
        email:userdet.email,
        address:userdet.address,
        phonenumber:userdet.phonenumber

    })
}


})
//login
const login=asynchandler(async(req,res)=>{
    const{email,password}=req.body;
    const userexists=await user.findOne({email:email});
    console.log(userexists);
    if(userexists && (await bcrypt.compare(password,userexists.password))){
    res.status(200).json({
        _id:userexists._id,
        name:userexists.name,
        email:userexists.email,
        address:userexists.address,
        phonenumber:userexists.phonenumber,
        token:generatetoken(userexists._id)


    })
     }
     else{
        res.status(400);
        throw new Error("Invaild email or password")

     }
    
});
const generatetoken=(id)=>{
    const token=jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"1d"});
    console.log(token);
    return token;
    
}

//getuser 
const getuser=async(req,res)=>{
    const result=await user.find();
    res.status(200).json({result})
}


const getuserbyid = async (req, res) => {
  try {
    // findById automatically converts the string ID to a MongoDB ObjectId
    const userid = await user.findById(req.params.id);

    if (!userid) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      success: true,
      result: userid
    });
  } catch (error) {
    // Handle invalid ID formats (CastError) or other server issues
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

//update user

const updateuser=asynchandler(async(req,res)=>{
    const { password } = req.body;
    let updateData = { ...req.body };
    const updatebyid=await user.findById(req.params.id)
    if(!updatebyid){
        res.status(400);
        throw new Error("user not found")
    }
       if (password) {
        const saltconfig = parseInt(process.env.SALT) ;
        const salt = await bcrypt.genSalt(saltconfig);
        updateData.password = await bcrypt.hash(password, salt);
        
    };
     const update=await user.findByIdAndUpdate(req.params.id,updateData,{new:true,runValidators: true }).select("-password");
   res.status(200).send(update);
})

// delete user
const deleteuser=asynchandler(async(req,res)=>{
    const deletebyid= await user.findById(req.params.id)
    if(!deletebyid){
        res.status(400);
        throw new Error("user not found")
    }
    await user.deleteOne({_id:req.params.id});
    res.status(200).send({deletedid:req.params.id,})
})






module.exports={register,login,getuser,getuserbyid,updateuser,deleteuser};