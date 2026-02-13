import mongoose from "mongoose"
const connectDB = async() =>{
    try{
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("db connected successfully")
    }catch(error){
        console.log("db connect error",error)
        process.exit(1)
    }
}
export default connectDB