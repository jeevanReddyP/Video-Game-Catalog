const mongoose=require("mongoose")
const Schema=mongoose.Schema

const gameSchema=new Schema({
    name:{
        type:String,
        required:true
    },
    genre:{
        type:String,
        enum:"RPG"||"Action"||"Adventure"||"Strategy"||"Sports"
    },
    releaseDate:Date,
    Publisher:mongoose.Schema.Types.ObjectId
})

module.exports=gameSchema