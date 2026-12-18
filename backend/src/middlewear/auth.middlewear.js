//middlewear :kon sa user login he ya kis user ne reqst ki he
import {varifyAccessToken} from "../utils/auth.utils.js"




export const authneticate = (req, res, next)=>{

  //access accestoken from headers
  // Authorization: Bearer <access_token>
  const accessToken = req.headers.authorization?.split(" ")[1]


  if(!accessToken){
    return res.status(400).json({
      message: "Access token not found in the header"
    })
  }

  //if got access token so read the data after varifying it
  try {
    const decoded = varifyAccessToken(accessToken)

    //data nikalo from token
    const{userId, role} = decoded

    //creating new property in req name user and store decodede user information in req
    req.user = {userId, role} 
    next()

  } catch (error) {
      res.status(401).json({
        message: "Invalid or exipre access token"
      })
  }
}


export default authneticate