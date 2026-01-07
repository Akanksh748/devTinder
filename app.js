const express=require("express");

const connectDB=require("./src/config/database");

const app=express();
const User = require('./src/models/user'); 

// const {validateSignUpData}=require("./src/utils/validatation");
// const bcrypt=require("bcrypt");

const cookieParser=require("cookie-parser");
// const jwt=require("jsonwebtoken");
// const userAuth=require("./src/middlewares/auth");
app.use(express.json()); 
app.use(cookieParser());
const authRouter=require("./src/routes/auth");
const profileRouter=require("./src/routes/profile");
const requestRouter=require("./src/routes/request");
app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter); 
//  app.post("/login",async(req,res)=>{
// //     try{
// //     const {emailId,password}=req.body;
// //     const user=await User.findOne({emailId:emailId});
// //     if(!user){
// //         throw new Error("Email id not present in db");
// //     }
// //     const isPasswordValid=await bcrypt.compare(password,user.password);
// //     if(isPasswordValid){
// //         const token=await jwt.sign({_id:user._id},"DEV@tinder$789");
// //         console.log(token);
// //         res.cookie("token",token);
// //         res.send("login successfull");
// //     }else{
// //         throw new Error("password is not valid");
// //     }

// //     }catch(err){
// //         res.status(400).send("Errror:"+err.message);
// //     }

// // });

// // app.post("/signup",async(req,res)=>{
// //     //validation of data
    
// //     //encrypt the password


// //     try{
// //         validateSignUpData(req);
// //         const{firstName,lastName,emailId,password}=req.body;
// //         const passwordHash= await bcrypt.hash(password,10);
// //         //saltrounds
// //         console.log(passwordHash);
// //          const user=new User({
// //             firstName,
// //             lastName,
// //             emailId,
// //             password:passwordHash
// //          });
//       await user.save();
//        res.send("User added successfully");
//     }catch(err){
//         res.status(400).send(err.message);
//     }
    
//  });

// app.get("/profile",userAuth,async(req,res)=>{
//     try{
//         const user=req.user;
        
//         res.send(user);
//     }catch(err){
//         res.status(400).send("Error:"+err.message);

//     }
// });

//get user by email
// app.get("/user",async(req,res)=>{
//     const userEmail=req.body.emailId;
//     try{
//    const user= await User.find({emailId:userEmail});
//    res.send(user);
//     }
//     catch(err){
//         res.status(400).send("user not found");
//     }
// })

//feeed api get all the users of the databse
// app.get("/feed",async(req,res)=>{
//     try{
//     const users= await User.find({});
//     res.send(users);
//     }
//     catch(err){
//         res.status(400).send("something went wrong");
//     }
// })

// app.delete("/user",async(req,res)=>{
//     const userId=req.body.userId;
//     try{
//         const user= await User.findByIdAndDelete(userId);
//         res.send("user delete successfully");

//     }catch(err){
//         res.status(400).send("something went wrong");
//     }
// });

// app.patch("/user",async(req,res)=>{
//     const userId=req.body.userId;
//     const data=req.body;
//     try{
//         const ALLOWED_UPDATES=[
//             "userId",
//             "photoUrl",
//             "about",
//             "age",
//             "skills"

//         ];
//         const isUpdateAllowed=Object.keys(data).every((k)=>
//             ALLOWED_UPDATES.includes(K)
//         );
//         if(!isUpdateAllowed){
//             throw new Error("UPdate not allowed");
//         }
//        const user= await User.findByIdAndUpdate(userId,data);
//         res.send("user updated successfully");
//     }catch(err){
//         res.status(400).send("Something went worong");
//     }
// });
connectDB()
.then(()=>{
    console.log("Database connection establisged...");
    app.listen(7777,()=>{
        console.log("server is successfully listening on the port 7777...");
    });
})
.catch((err)=>{
    console.error("databse cannot be extablished");
})

// app.get(
//     "/user",
//     (req,res,next)=>{
//     console.log("handling the route user 1");
//     next();
// },
// (req,res,next)=>{
//     console.log("Handling the route user 2");
//     next();

// },
// (req,res,next)=>{
//     console.log("hanlding the route user 3");
//     next();
// },
// (req,res,next)=>{
//     console.log("handling the route user 4");
//     res.send("4th response");
    
// });


// app.listen(3000,()=>{
//     console.log("server is successfully listening on port 3000...");
// });