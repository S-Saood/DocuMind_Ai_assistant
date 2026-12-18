import express from "express"
import connectDb from "../config/db.js"
import authRoute from "../routes/auth.route.js"
import cookieParser from "cookie-parser"



const app = express()

app.use(express.json())
app.use(cookieParser());


//preFix
app.use("/api/auth", authRoute)


await connectDb()




export default app