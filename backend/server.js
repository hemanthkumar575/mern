const express=require("express");
const mongoose=require("mongoose");
const User=require("./src/models/users");
const app=express();
    app.use(express.json())
    app.get("/",(req,res)=>{
        res.send("created successfully");
    });
    app.post("/user",async(req,res)=>{
        const data=req.body;
        const user=await User.create(data);
        res.json(user)
    });
    app.listen(5000,()=>{
        mongoose.connect("mongodb://localhost:27017/hemanth").then(console.log("MongoDB connected")).catch(err=>console(""))
        console.log("server created at 5000");
    });