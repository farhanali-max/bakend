import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import {dbconnection} from './database/dbconnection.js'; // Ensure this is the correct path to your database connection file
import  reservationRoute  from './routes/reservationRoute.js'; // Ensure this is the correct path to your reservation route
import { errormiddleware } from './error/error.js';


const app = express();
dotenv.config({ path:'./config/config.env'});
app.use(
    cors({
        origin: process.env.FRONTEND_URL,
        methods: ['POST'],
        credentials: true,
    })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/v1/reservation', reservationRoute); // Ensure this is the correct path to your reservation route



dbconnection(); // Ensure this is the correct function to connect to your database
app.use(errormiddleware)
export default app;