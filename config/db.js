const mongoose=require("mongoose")

const connectDB=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected")
    } catch (error) {
        console.log("Erorr Connecting to MongoDB")
        console.log(error)
    }
}
module.exports=connectDB