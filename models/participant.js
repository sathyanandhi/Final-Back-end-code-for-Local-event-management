const mongoose=require("mongoose");
const participantSchema=new mongoose.Schema({
   event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "event", // Matches the exported model name
        required: true
    },
    participantname:{
        type:String,
        require:[true,"Name is required"],
        trim:true
    },
    email:{
         type: String, required: true ,
         lowercase: true,
        match:[/^\S+@\S+\.\S+$/,"Enter valid email"]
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
// This allows one email PER event, but the same email can join Event A and Event B
participantSchema.index({ email: 1, event: 1 }, { unique: true });

module.exports=mongoose.model("participant",participantSchema)