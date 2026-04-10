import express from 'express';
import router from './routes/user_route.js';
import rout from './routes/contact_route.js';
import 'dotenv/config';
import cors from 'cors';
import connectionBD from './utils/db.js';
import error_middleware from './middleware/error_middleware.js';

const PORT = process.env.PORT;
const app = express();

//Express into json fomate******
app.use(express.json());

//Cors For frontend connection************
var corsOptions = {
  origin: 'http://localhost:5173',
 methods:"GET, POST, PUT, DELETE, PATCH, HEAD",
 credentials:true,
};
app.use(cors(corsOptions));

//Routes ***********
app.use('/api/auth',router);
app.use('/contact/form',rout);

//ErrorMiddleware **********
app.use(error_middleware);

// Database Connection ***********
connectionBD()

app.listen(PORT,()=>{
    console.log("Server is runing on Port",PORT);
})