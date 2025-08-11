const mongoose=require("mongoose")
const Schema=mongoose.Schema

const publisherSchema=new Schema({
    name:{
        type:String,
        required:true
    },
    location:String,
    yearEstablishe:{
        type:Number,
        
    }
})

module.exports=publisherSchema