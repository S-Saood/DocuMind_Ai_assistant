import dotenv from "dotenv"
dotenv.config()


const config = {
  MONGO_URI: process.env.MONGO_URI,
  PORT: process.env.PORT,
  ACCESS_SECRET: process.env.ACCESS_SECRET,
  REFRESH_SECRET: process.env.REFRESH_SECRET,
  IMAGEKIT_API: process.env.IMAGEKIT_API
}


export default config