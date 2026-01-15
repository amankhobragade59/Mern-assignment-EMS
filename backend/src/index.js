import express from 'express';
import {connectDb} from './utils/connect_db.js'
import employeeRoute from './routes/employee.route.js';
import dotenv from 'dotenv';
import cors from 'cors'
dotenv.config();

const app = express();

//middlewares
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true,
}));
const port = process.env.PORT;

app.use("/employee",employeeRoute);
app.listen(port,()=>{
    connectDb();
    console.log("server started at ",port);
})