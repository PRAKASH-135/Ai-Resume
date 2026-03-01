const userModel = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function registerUser(req,res)
{
   const {name,email,password} = req.body;

   if(!name || !email || !password)
   {
      return res.status(400).json({
        message:"please fill all the fields"
      })
   }
     
   const user = await userModel.findOne({email});

   if(user)
   {
    return res.status(400).json({
        message:"user already exists"
    })
   }

   const hash =await bcrypt.hash(password,10);

   const newUser = new userModel({
    name,
    email,
    password:hash
   })


   await newUser.save(); 

   const token = jwt.sign({
    id : newUser._id,
    name: newUser.name,
   },process.env.jwt_secret)

   res.cookie("token",token);

   res.status(201).json({
      message:"Successfully Registered",
      user:{
        id:newUser._id,
        email:newUser.email,
      }
   })
}

async function LoginUser(req,res)
{
    const {email,password} = req.body;
    if(!email || !password)
    {
        return res.status(400).json({
            message:"please fill all the fields"
        })
    }

    const ExistingUser = await userModel.findOne({email});

    if(!ExistingUser)
    {
        return res.status(400).json({
            message:"user does not exist"
        })
    }

    const isMatch = await bcrypt.compare(password,ExistingUser.password);

    if(!isMatch)
    {
        return res.status(400).json({
            message:"invalid credentials"
        })
    }

    const token = jwt.sign({
    id : ExistingUser._id,
   },process.env.jwt_secret)

   res.cookie("token",token)

   res.status(200).json({
    message:"Login Successful",
    user:{
        id:ExistingUser._id,
        email:ExistingUser.email
       
    }
   })
}

async function LogoutUser(req,res)
{
     res.clearCookie("token")
     res.status(200).json({
        message:"Logout Successfull"
     })
}

module.exports={registerUser,LoginUser,LogoutUser}