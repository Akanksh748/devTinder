const mongoose=require("mongoose");

const userSchema=mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        minLength:4
    },
    lastName:{
        type:String,
    },
    emailId:{
        type:String,
        required:true,
        unique:true,
        validator(value){
            if(!validator.isEmail(value)){
              throw new Error("Invalid email address:"+value);
            }
        }
    },
    gender:{
        type:String,
        validate(value){
          if(!["male","female","others"].includes(value)){
            throw new Error("Gender is not valid");
          } 
        }

    },
    password:{
        type:String,
        required:true,
    },
    photoUrl:{
        type:String,

    },
    about:{
        type:String,
        default:"This is default value of about",

    },
},

    {
    timestamps:true,
    }

    
);

module.exports=mongoose.model("User",userSchema);