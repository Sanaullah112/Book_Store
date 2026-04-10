import {Schema,model} from "mongoose";

const contactShema =new Schema({
    name : {
       type : String,
       required : true
    },
     email : {
       type : String,
       required : true,
       unique : true
    },
     message : {
       type : String,
       required : true
    },
});

const Contact = new model('Contact',contactShema);

export default Contact;
