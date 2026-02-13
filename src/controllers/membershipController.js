import Membership from "../models/membership.js";
export const getAllMemberships = async(req,res,next) => {
    try{
        const memberships = await Membership.find();
        return res.status(200).json({
            success:true,
            message:memberships.length? "Memberships fetched successfully":"No memberships found",
            data:memberships
        })
    }catch(error){
        next(error)
    }
}