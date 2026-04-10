import contact from "../controller/cont_controller.js";
import express from 'express';

const rout = express();
rout.route('/contact').post(contact);

export default rout;