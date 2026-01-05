const jwt=require("jsonwebtoken");
const User = require('../models/user'); 


const userAuth=async(req,res,next)=>{
    //read the token from the req cookies
    //validate the token
    //find the username
    try{
        const cookies=req.cookies;
        const{token}=cookies;
        if(!token){
            throw new Error("Token is not valid");
        }
        const decodeObj=await jwt.verify(token,"DEV@tinder$789");
        const {_id}=decodeObj;

        const user=await User.findById(_id);
        if(!user){
            throw new Error("user not found");
        }
        req.user=user;
        next();
    }catch(err){
        res.status(400).send("ERROR"+err.message);
    }

    };
    module.exports = userAuth;


