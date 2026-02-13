import mongoose,{Schema} from "mongoose";
const membershipSchema =new Schema(
    {
        name:{
            type:String,
            required:[true,"Name is required"]
        }
    },{timestamps:true}
)
export default mongoose.model("Membership",membershipSchema)