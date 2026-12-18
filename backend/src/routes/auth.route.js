import express from "express"
import {registerValidator, loginValidator} from "../validator/auth.validator.js"
import userModel from "../models/user.model.js"
import {register, login, refresh, getMe, logout} from "../controller/auth.controller.js"
import authneticate from "../middlewear/auth.middlewear.js"



const router = express.Router()



//1- POST : /api/auth/register
// acpect req.body{name, email, password}
// res.status -> 201, and userdata + accessToken

router.post("/register", registerValidator, register)


//2- POST : /api/auth/login
// acpect req.body{email, password}
// res.status -> 200

router.post("/login", loginValidator, login)


//3- POST : /api/auth/refresh
//objective : to create new acess and refresh token
//save in Db and cookie

router.post("/refresh", refresh)



// 4 - POST : /api/auth/me
// jo bhi user currently login he uski details
// jo bhi user req krega uska dta

router.get("/me", authneticate, getMe)







// 5 - POST : /api/auth/logout

router.post("/logout", logout)


export default router