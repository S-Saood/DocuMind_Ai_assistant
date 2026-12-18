import {body, validationResult} from "express-validator"

const registerValidator = [
  body('email')
    .exists().withMessage("Email is required").bail()
    .trim()
    .isEmail().withMessage("Enter a valid email address"),

  body('name')
    .exists().withMessage("Name is required").bail()
    .trim()
    .isString().withMessage("Name must be string")
    .isLength({min:2, max:50}).withMessage("Name length must be 2"),

  body('password')
    .exists().withMessage("Password is required").bail()
    .trim()
    .isString().withMessage("Password must be string")
    .isLength({min:6}).withMessage("Password must be mininum 6 charactor long"),

    //middlewear
    (req, res, next)=>{

      const errors = validationResult(req)

      if(!errors.isEmpty()){
        return res.status(400).json({
          message: "Invalid Request",
          errors: errors.array()
        })
      }

      next()
    }
]


const loginValidator = [
  body('email')
    .exists().withMessage("Email is required").bail()
    .trim()
    .isEmail().withMessage("Enter a valid email address"),

  body('password')
    .exists().withMessage("Password is required").bail()
    .trim()
    .isString().withMessage("Password must be string")
    .isLength({min:6}).withMessage("Password must be mininum 6 charactor long"),

    //middlewear
    (req, res, next)=>{
      const errors = validationResult(req)

      if(!errors.isEmpty()){
        return res.status(400).json({
          message: "Invalid data",
          errors: errors.array()
        })
      }

      next()
    }
]

export {registerValidator, loginValidator}

