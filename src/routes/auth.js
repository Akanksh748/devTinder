


const express=require("express");
const authRouter=express.Router();
const {validateSignUpData}=require("../utils/validatation");
const User = require('../models/user'); 
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
authRouter.post("/signup",async(req,res)=>{
    //validation of data
    
    //encrypt the password


    try{
        validateSignUpData(req);
        const{firstName,lastName,emailId,password}=req.body;
        const passwordHash= await bcrypt.hash(password,10);
        //saltrounds
        console.log(passwordHash);
         const user=new User({
            firstName,
            lastName,
            emailId,
            password:passwordHash
         });
      await user.save();
      res.send("User added successfully");
    }catch(err){
        res.status(400).send(err.message);
    }
    
});

authRouter.post("/login",async(req,res)=>{
    try{
    const {emailId,password}=req.body;
    const user=await User.findOne({emailId:emailId});
    if(!user){
        throw new Error("Email id not present in db");
    }
    const isPasswordValid=await bcrypt.compare(password,user.password);
    if(isPasswordValid){
        const token=await jwt.sign({_id:user._id},"DEV@tinder$789");
        console.log(token);
        res.cookie("token",token);
        res.send("login successfull");
    }else{
        throw new Error("password is not valid");
    }

    }catch(err){
        res.status(400).send("Errror:"+err.message);
    }

});

authRouter.post("/logout",async(req,res)=>{
    res.cookie("token",null,{
        expires:new Date(Date.now()),

    }); 
    res.send("logout successfull")
})
module.exports=authRouter;