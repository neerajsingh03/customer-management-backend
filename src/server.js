import express from "express"
import dotenv from "dotenv"
import cors from "cors";
import connectDB from "./config/db.js"
import { errorHandler } from "./middlewares/error.js"
import { membershipSeed } from "./seed/memberships.js"
import router from "./routes/index.js"
dotenv.config()
const app = express()
app.use(cors({
    origin:process.env.FRONTEND_URL || "http://localhost:3000",
}))
app.use(express.json())
app.use(express.urlencoded({extended:true}))
const PORT = process.env.PORT || 5000
app.get("/",(req,res) => {
    res.send(`Server is running PORT ${PORT}`)
})
app.use("/api",router)
app.use(errorHandler)

const serverStart = async() => {
    try{
        await connectDB()
        await membershipSeed()
        app.listen(PORT,() => {
            console.log(`server is running http://localhost:${PORT}`)
        })
    }catch(error){
        console.log("server run error",error)
    }
}
serverStart()
