import config from "../config/config.js"
import jwt from "jsonwebtoken"


//generate Access token
export const generateAccessToken = ({userId, role})=>{
  const accessToken = jwt.sign({
    userId, role
  },  config.ACCESS_SECRET, {expiresIn: "15Min"})

  return accessToken
}


//generate Refresh token
export const generateRefreshToken = ({userId, role})=>{
  const refreshToken = jwt.sign({
    userId, role
  },  config.REFRESH_SECRET, {expiresIn: "7Days"})

  return refreshToken
}


//varify Refresh token
export const varifyRefreshToken = (refreshToken)=>{
  return jwt.verify(refreshToken, config.REFRESH_SECRET)
}





//varify Access token
export const varifyAccessToken = (accessToken)=>{
  return jwt.verify(accessToken, config.ACCESS_SECRET)
}