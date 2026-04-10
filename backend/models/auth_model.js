import mongoose from "mongoose";
import { email, string } from "zod";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';



const userSchema = new mongoose.Schema({
    name : {
        type : string,
        required : true
    },
     email : {
        type : string,
        required : true,
        unique : true
        
    },
     password : {
        type : string,
        required : true
    },
});


userSchema.pre("save",async function (next){
    try {
          const user = this
      if (!user.isModified("password")) {
        next();
      } else {
         const salt = await bcrypt.genSalt(10);
         const hash = await bcrypt.hash(user.password, salt);
         user.password = hash;
      }
    } catch (error) {
        console.log("Hash Error ",error)
    }
});

//Generateing token ************
userSchema.methods.generateToekn = async function () {
 try {
       return jwt.sign({
        userID : this._id.toString(),
        userEmail : this.email
    },process.env.SECRET_KEY,{
        expiresIn : '3d'
    });
 } catch (error) {
    console.log('Token is Not Generated',error);
 }
};


//Compare Hash Password *************
userSchema.methods.comparePasssword = async function (password) {
      return bcrypt.compare(password,this.password);
     
}

// User Model*******
const User = mongoose.model('User',userSchema);

export default User;