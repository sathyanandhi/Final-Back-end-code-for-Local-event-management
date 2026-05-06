const express=require("express");
const app=express();
const cors=require('cors')
const userroute=require("./routes/userroute");
const eventroute=require("./routes/eventroute")
const participantroute=require("./routes/participantroute")
const postroute=require("./routes/postroute")
const connectDB = require("./config/db");
require("dotenv").config()
const port=process.env.PORT;
app.use(express.json());
connectDB();
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// This line is mandatory for local images to work
app.use("/uploads", express.static("uploads"));

app.use("/localevent",userroute)
app.use("/localevent",eventroute)
app.use("/localevent",participantroute);
app.use('/localevent',postroute);
app.listen(port,()=>{
    console.log("Server is running in",port);
    
})
