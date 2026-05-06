const mongoose=require("mongoose")
const eventSchema=new mongoose.Schema({
    eventname:{ type:String,
        require:[true,"Event Name is required"],
        trim:true},
  eventdate: { type: Date, required: true },
  eventtime: { type: String, required: true }, // Store as HH:mm
  venue: { type: String, required: true },
  map: { type: String },        // Link to Google Maps
  img: { type: String },      // Path or URL to event banner
  capacity: { type: Number, required: true },
  eventdescription: { type: String },
  selectcategory: { type: String, required: true },
},{
    timestamps:true
}
);  

module.exports=mongoose.model("event",eventSchema);