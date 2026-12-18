import userModel from "../models/user.model.js"
import bcrypt from "bcrypt";
import {generateAccessToken, generateRefreshToken, varifyRefreshToken} from "../utils/auth.utils.js"



//register function api

export const register = async (req, res)=>{

  const{name, email, password} = req.body

  //check if user alrady exists
  const isUserAlredyExists = await userModel.findOne({
    email
  })

  //if yes
  if(isUserAlredyExists){
    return res.status(400).json({
      message: "User alreday exists with this email",
      errors:[
        {
          path: "email",
          msg: "User already exists with this email"
        }
      ]
    })
  }

  // if not exists create new
  const user = await userModel.create({
    name, 
    email, 
    passwordHash: await bcrypt.hash(password, 10)
  })


  //Generate access token
  const accessToken = 
    generateAccessToken({
    userId: user._id,
    role: user.role
  })
  

  //Generate refresh token
  const refreshToken = 
    generateRefreshToken({
      userId: user._id,
      role: user.role
    })


    //save refresh token in cookie
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true
    })


    //also save refresh token in Database

    await userModel.findByIdAndUpdate(user._id, {
      refreshToken: refreshToken
    })
    


  //send res if save in DB with accessToken
  return res.status(201).json({
    message: "User Registered Successfully", 
    data:{
      user:{
        email : user.email,
        name: user.name,
        id: user._id
      },
      accessToken
    }
  })
}


//login fucntion api
//description : login a user and create a new set of access and refresh token

export const login = async (req, res)=>{
  const {email, password} = req.body

  //find user in DB
  const user = await userModel.findOne({email})


  //if not return res
  if(!user){
    return res.status(400).json({
      message: "Invalid email or password"
    })
  }


  //if find so match the password 
  const isPasswordValid = await bcrypt.compare(password, user.passwordHash)

  if(!isPasswordValid){
    return res.status(400).json({
      message: "Invalid email or password"
    })
  }


  //if all are right and match password, so login, and create access and reftes token

  //create access token
  const accessToken = generateAccessToken({
    userId: user._id,
    role: user.role
  })

  //create refresh token
  const refreshToken = generateRefreshToken({
    userId: user._id,
    role: user.role
  })


  //save in db refresh token
  await userModel.findByIdAndUpdate(user._id, {
    refreshToken
  })


  //also update cookie
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true
  })


  res.status(200).json({
    message: "User loggedIn successfully", 
    data:{
      user: {
        id: user._id,
        email: user.email,
        name: user.name
      },
      accessToken
    }
  })
}



//controller to rotate token
export const refresh = async (req, res)=>{

  //get refresh token from ccokie
  const refreshToken = req.cookies.refreshToken
  
  //if not found return
  if(!refreshToken){
    return res.status(401).json({
      message: "Refresh token is required."
    })
  }

  //if refresh token found, varify it 
  try {
    const decoded = varifyRefreshToken(refreshToken)

    //jo bhi data aay refresh token se use nikal lo decoded me userId, role

    const {userId, role} = decoded

    //is userID ke sath jo bhi user Database me rehta use find krte he

      //find user with id
    const user = await userModel.findById(userId)


    //if not found user with id
    if(!user){
      return res.status(401).json({
        message: "User not found"
      })
    }


    //compare both refresh token, save in Database with this user and the refresh token we get from cookies
        // if bot are not equal make null from database refresh token


    if(refreshToken !== user.refreshToken){
      await userModel.findByIdAndUpdate(
        user._id, {
          refreshToken : null
        }
      )
      

      
    return res.status(401).json({
      message: "Refresh token mismatch"
    })
    }



    // //if both tokens are matched
    // create new access and refres toekn


    const accessToken = generateAccessToken({
      userId, role
    })


    const newRefreshToken = generateRefreshToken({
      userId, role
    })

    //save new refresh token in DB

    await userModel.findByIdAndUpdate(user._id, {
      refreshToken: newRefreshToken
    })

    //save refresh token in cookie

    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true
    })


    //send status
    
    



    res.status(200).json({
      message: "Tokens rotated successfully", 
      data: {
        user: {
          email : user.email,
          name: user.name,
          id: user._id
        },
        accessToken
      }
    })

  } catch (error) {
    return res.status(401).json({
      message: "Invalid refresh Token"
    })
  }
}





//conteller to get user info
export const getMe = async (req, res)=>{

  //we are sending this data in req from middlewear
  const {userId, role} = req.user

  const user = await userModel.findById(userId)

  res.status(200).json({
    message: "User data fetched successfully",
    data: {
      user: {
        email: user.email,
        name: user.name,
        id: user._id
      }
    }
  })
}




export const logout = async (req, res)=>{
  
}





