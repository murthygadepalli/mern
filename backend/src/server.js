import express from 'express';
import notesRoutes from './routes/notesRoutes.js';
import { connect } from 'mongoose';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import ratelimiter from './middlewares/ratelimiter.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5001;



//middleware
app.use(express.json()); //allow us to parse incoming JSON data in request bodies

app.use(ratelimiter)
/// our simple middleware to log incoming requests
app.use((req,res,next)=>{
    console.log(`req.method===================>is "${req.method}"& req url is  ${req.path},req.path is ${req.path} `);
    next();
})

app.use("/api/notes",notesRoutes);

connectDB().then(()=>{
app.listen(port,()=>{
    console.log("Server is running on port ",port);
});
});



