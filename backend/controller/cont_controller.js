
import Contact from "../models/contact_model.js";

const contact = async (req,res,next)=>{
    try {
        const respone = req.body;
        const createCOntact = await Contact.create(respone);
        if (createCOntact) {
            res.status(200).json({message:"Message Send SuccessFully.",createCOntact});
        } else {
           res.status(404).json({message:"Contact Failed."}); 
        }
    } catch (error) {
        next(error);
    }
};

export default contact;