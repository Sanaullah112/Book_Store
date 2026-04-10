import express from 'express';
import { Home, Register, Login, UserData } from '../controller/user_controller.js';
import validator from '../middleware/validator_middleware.js';
import User from '../validator/user_validation.js';
import userDataMiddleware from '../middleware/userMiddleware.js';

const app = express.Router()

app.route('/').get(Home);
app.route('/register').post(validator(User),Register);
app.route('/login').post(Login);
app.route('/userData').get(userDataMiddleware,UserData);



export default app ;