import User from "../models/auth_model.js";
import bcrypt, { compare } from "bcryptjs";



//******************** * */
//Home  */
const Home = async (req,res) =>{
    try {
        res.send(' haha haFrom Auth Route')
    } catch (error) {
            console.log(error);
    }
}

//****************** * */
//Registration Setup */
const Register = async (req, res, next) => {
  
   try {
     //Data From Frontend Body ******
    const {name,email,password} = req.body;

     //Checking Email *****
    const emailExist = await User.findOne({email:email});

    //COndition For email******
    if (emailExist) {
        res.status(401).json({message:"One account created on this email."});
    } else {
        const creatUser = await User.create({name,email,password});

        //Condition For creating*******
        if (creatUser) {
            res.status(200).json({message:"Registration SuccessFully.",creatUser,token:await creatUser.generateToekn(),userID:creatUser._id.toString()});
        } else {
            res.status(501).json({message:"Registration Field."});
        }
    }
   } catch (error) { 
    next(error);
   }
};


//****************** * */
//Login Setup */
const Login = async (req, res, next) => {
    try {
        //Data from frontend login *****
        const {email,password} =req.body;

        //email and password checking *****
        const existEmail = await User.findOne({email:email});

        //EMail Condition ******
        if (!existEmail) {
            res.status(404).json({messsage:"Invalid Credentials."});
        } else {
              
            // Password Compare **********
            const passwordExist = await existEmail.comparePasssword(password);

            //COndition for password and eamil********
            if (passwordExist) {
                res.status(200).json({message:"Login SuccessFully.",existEmail,token:await existEmail.generateToekn(),userID:existEmail._id.toString()})
            } else {
                res.status(404).json({message:"Incorrect email or password."});
            }
        }


    } catch (error) {
        next(error);
    }
};



//****************** * */
//Getting Data useing token  */
const UserData = async (req, res, next) =>{
    try {
        const userData = req.user;
     return   res.status(200).json({userData});
    } catch (error) {
        next(error);
    }
}

export {Home,Register,Login,UserData} ;