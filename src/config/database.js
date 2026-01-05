const mongoose=require("mongoose");

const connectDB=async()=>{
    await mongoose.connect("mongodb+srv://akankshachaturvedi227_db_user:KmIUWwzAt1k38Kbo@cluster0.d5kd1ak.mongodb.net/DevTinder");

};
connectDB().then(()=>{
    console.log("database connection established...");

})
.catch((err)=>{
    console.log("database cannont be establised");
})

module.exports=connectDB;