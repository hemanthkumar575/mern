const mongoose=require("mongoose");
const userSchema=new mongoose.Schema({
    UserName:{
        type:String,
        requrieed:true,
    },
    Email:{
        type:String,
        requried:true,
    },
    Password:{
        type:String,
        requried:true,
    }
});
module.exports=mongoose.model("User",userSchema)