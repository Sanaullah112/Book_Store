import  jwt  from "jsonwebtoken";
import User from '../models/auth_model.js';

const userDataMiddleware = async(req, res, next) => {
     const token = req.header("Authorization");
     if(!token) {
        res.status(401).json({message:"Token value is not found."});
     }
     const jwtToken = token.replace('Sxin','').trim();
     console.log(jwtToken);
     try {
       const isVerify = jwt.verify(jwtToken,process.env.SECRET_KEY) ;
       if (isVerify) {
        const userData = await User.findOne({email:isVerify.userEmail}).select({password:0});

        //Custome Propety*******
        req.user = userData,
        req.token = token,
        req.userID = userData._id
        next();
       } else {
         res.status(401).json({message:"token verification not found."});
       }
     } catch (error) {
        next(error);
     }
};

export default userDataMiddleware;