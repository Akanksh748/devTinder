const express=require("express");

const app=express();

app.get(
    "/user",
    (req,res,next)=>{
    console.log("handling the route user 1");
    next();
},
(req,res,next)=>{
    console.log("Handling the route user 2");
    next();

},
(req,res,next)=>{
    console.log("hanlding the route user 3");
    next();
},
(req,res,next)=>{
    console.log("handling the route user 4");
    res.send("4th response");
    
});


app.listen(3000,()=>{
    console.log("server is successfully listening on port 3000...");
});