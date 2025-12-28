const express=require("express");

const app=express();

app.use("/hello",(req,res)=>{
    res.send("hello heloo helooo");
});

app.use("/test",(req,res)=>{
    res.send("hello from the me");
});
app.use((req,res)=>{
    res.send("hello from the server");
});
app.listen(3000,()=>{
    console.log("server is successfully listening on port 3000...");
});