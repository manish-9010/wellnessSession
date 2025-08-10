const express=require("express");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const User=require("../models/User");

const router=express.Router();

router.post("/register",async(req,res)=>{
    const{email,password}=req.body;
    const hashedPassword=await bcrypt.hash(password,10);
    try{
       const user=await User.find({email:email});
       if(user){
        return res.status(200).json({success:"false",message:"User already exists"})
       }
       const newUser=new User({email,password:hashedPassword});
       await newUser.save();
       return res.status(200).json({success:"true",message:"user register successfully"});
    }
    catch(err){
        res.status(400).json({error:"some internal error"});
    }
});

router.post("/login",async(req,res)=>{
  const {email,password}=req.body;
  const user=await User.findOne({email});
  if(!user){
    return res.status(200).json({success:"false",message:"Invalid credentials"});
  }
  const valid=await bcrypt.compare(password,user.password);
  if(!valid){
    return res.status(200).json({success:"false",message:"Invalid credentials"});
  }
  const token=jwt.sign({id:user._id},process.env.JWT_SECRET);
  res.status(200).json({success:"true",message:"login successfully"});
});
module.exports=router;