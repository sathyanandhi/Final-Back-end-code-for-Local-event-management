const event=require("../models/event")
const asynchandler=require("express-async-handler")
const dayjs = require('dayjs');
const utc = require('dayjs/plugin/utc');
dayjs.extend(utc);
const customParseFormat = require('dayjs/plugin/customParseFormat');
dayjs.extend(customParseFormat);

// create event
const createevent = asynchandler(async (req, res) => {
    const { 
        eventname, eventdate, eventtime, venue, 
        map, img, capacity, eventdescription, selectcategory 
    } = req.body;

    // 1. Parse DD/MM/YYYY string into a JS Date object
    const parsedDate = dayjs(eventdate, "DD/MM/YYYY", true);

    // 2. Check if the date is valid before saving
    if (!parsedDate.isValid()) {
        res.status(400);
        throw new Error("Invalid date format. Please use DD/MM/YYYY");
    }

    // 3. Save to database using the parsed Date object
    const saveevent = await event.create({
        eventname,
        eventdate: parsedDate.toDate(), // Save as actual Date object
        eventtime,
        venue,
        map,
        img,
        capacity,
        eventdescription,
        selectcategory
    });

    res.status(201).json(saveevent);
});

const getevent=asynchandler(async(req,res)=>{
    let result=await event.find();
    res.status(200).json({result});

});

//update event details
const updateevent = asynchandler(async (req, res) => {
    const findevent = await event.findById(req.params.id);
    if (!findevent) {
        res.status(400);
        throw new Error("event not found");
    }

    let updateData = { ...req.body };
    
    if (req.body.eventdate) {
        // FIX: Use dayjs.utc() to parse the DD/MM/YYYY string
        // This ensures midnight stays midnight and doesn't shift back a day.
        const parsedDate = dayjs.utc(req.body.eventdate, "DD/MM/YYYY", true);
        
        if (!parsedDate.isValid()) {
            res.status(400);
            throw new Error("Invalid date format. Please use DD/MM/YYYY");
        }
        
        // Convert to native JS Date for MongoDB while maintaining UTC
        updateData.eventdate = parsedDate.toDate();
    }

    const updated = await event.findByIdAndUpdate(
        req.params.id, 
        updateData, 
        { new: true, runValidators: true }
    );
    
    res.status(200).send(updated);
});

// delete event
const deleteevent=asynchandler(async(req,res)=>{
      const findevent=await event.findById(req.params.id);
    if(!findevent){
        res.status(400);
        throw new Error("event not found")
    }
    const deleteone=await event.deleteOne({_id:req.params.id});
        // res.status(200).send(deleteone)
         res.status(200).send({deletedid:req.params.id})
    })
 //  get event by id
 const geteventbyid=async(req,res)=>{
    try{
        const eventid=await event.findById(req.params.id);
        if(!eventid){
            return res.status(404).json({message:"event not found"})
        }
        res.status(200).json({
            succuss:true,
            result:eventid
        })
    }
    catch(error){
        res.status(500).json({message:"server error",error:error.message})
    }
 }



module.exports={createevent,getevent,updateevent,deleteevent,geteventbyid}