const mongoose=require("mongoose");
const userSchema=new mongoose.Schema({
    name:{
        type:"String",
        require:[true,"Name is required"],
        trim:true
    },
    email:{
        type:"String",
        required:[true,"email is required"],
        unique:true,
         lowercase: true,
        match:[/^\S+@\S+\.\S+$/,"Enter valid email"]
    },
    password:{
        type:"String",
        required:[true,"password is required"],
        minlength: 8,

    },
    phonenumber:{
        type:"String",
        required:[true,"phonenumber is required"]
    },
    address: {
    type: "String",
    required: true,
  }
},
  {
    timestamps:true
  }
);
module.exports=mongoose.model("user",userSchema)