const participant=require("../models/participant");
const asynchandler=require("express-async-handler")
const event=require("../models/event")
const mongoose = require("mongoose")
//register
const register = asynchandler(async (req, res) => {
    const { participantname, email, phonenumber, address, event: eventId } = req.body;

    if (!participantname || !email || !phonenumber || !address || !eventId) {
        res.status(400);
        throw new Error("please fill all the fields");
    }

    // Check if user already registered for THIS specific event
   const userexists = await participant.findOne({ email, event: eventId });
    if (userexists) {
        res.status(400);
        throw new Error("Participant already registered for this event");
    }

    // Save using the eventId from req.body
    const userdet = await participant.create({
        participantname,
        email,
        address,
        phonenumber,
        event: eventId // Use the ID from the body here!
    });

    if (userdet) {
        res.status(201).json({ userdet });
    }
});


const getMergedData = asynchandler(async (req, res) => {
    const data = await participant.aggregate([
        {
            $lookup: {
                from: "events",          // Check your DB: it's usually lowercase plural
                localField: "event",     // Field in Participant
                foreignField: "_id",     // Field in Event
                as: "result"         // Output field name
            }
        },
        {
            $unwind: {
                path: "$result",
                preserveNullAndEmptyArrays: true // Shows participant even if event is missing
            }
        }
    ]);
    res.status(200).json(data);
    console.log(data);
    

});


  //get participants
const getparticipant=async(req,res)=>{
    const result=await participant.find();
    res.status(200).json({result})
}


const getparticipantbyid = async (req, res) => {
  try {
    // findById automatically converts the string ID to a MongoDB ObjectId
    const participantid = await participant.findById(req.params.id);

    if (!participantid ) {
      return res.status(404).json({ message: 'Participant not found' });
    }

    res.status(200).json({
      success: true,
      result: participantid 
    });
  } catch (error) {
    // Handle invalid ID formats (CastError) or other server issues
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};






const getUserRegisteredEvents = asynchandler(async (req, res) => {
    // 1. Get ID from params
    const userId = req.params.id; 
    
    // Debugging: Check console to see what 'userId' actually is
    console.log("Received ID:", userId);

    // 2. Validate format
    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
        res.status(400);
        throw new Error("Invalid User ID format");
    }

    // 3. Query based on your Schema
    // IMPORTANT: Since your participant schema uses email, match by email 
    // OR if you added a 'user' field, match by user.
    const data = await participant.aggregate([
        {
            // If you are linking by User ID:
            $match: { user: new mongoose.Types.ObjectId(userId) }
        },
        {
            $lookup: {
                from: "events",
                localField: "event",
                foreignField: "_id",
                as: "eventDetails"
            }
        },
        { $unwind: "$eventDetails" }
    ]);

    res.status(200).json(data);
});





module.exports={register,getparticipant,getparticipantbyid,getMergedData,getUserRegisteredEvents};