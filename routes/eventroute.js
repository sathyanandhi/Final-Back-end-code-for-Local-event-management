const express=require("express")
const eventrouter=express.Router();
const {createevent,getevent,updateevent,deleteevent,geteventbyid}=require("../controllers/eventcontroller")
// const {protect}=require("../middleware/auth")
eventrouter.post("/createevent",createevent)
eventrouter.get("/getevent",getevent);
eventrouter.put("/updateevent/:id",updateevent);
eventrouter.delete("/deleteevent/:id",deleteevent);
eventrouter.get("/geteventbyid/:id",geteventbyid);




module.exports=eventrouter;