const express=require("express")
const participantrouter=express.Router();
const {register,getparticipant,getparticipantbyid,getMergedData,getUserRegisteredEvents}=require("../controllers/participantcontroller")
// const {protect}=require("../middleware/auth")
participantrouter.post("/booking",register)
participantrouter.get("/getparticipant",getparticipant);
participantrouter.get("/getparticipantbyid/:id",getparticipantbyid);
participantrouter.get("/getMergedData",getMergedData);
participantrouter.get("/getUserRegisteredEvents/:id",getUserRegisteredEvents);





module.exports=participantrouter;