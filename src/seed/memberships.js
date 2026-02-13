import Membership from "../models/membership.js";
const defaultMemberships = [
    {name:"Gold"},
    {name:"Diamond"}
]
export const membershipSeed = async() =>{
    try{
        for (let item of defaultMemberships) {
            const exists = await Membership.findOne({ name: item.name });

            if (!exists) {
                await Membership.create(item);
                console.log(`${item.name} added`);
            } else {
                console.log(`${item.name} already exists`);
            }
        }
        console.log("Seed process completed")
    }catch(error){
        console.error("Seed error", error);
    }
}