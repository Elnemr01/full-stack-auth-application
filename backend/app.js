
import { configDotenv } from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import userRouter from './router/userRouter.js';
import verifyToken from './utils/verifyToken.js';
import cors from 'cors';




configDotenv();
const app=express();
app.use(express.json());



app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
    })
);

mongoose.connect(process.env.DATABASE_URL).then(()=> {
    console.log('connected to database')
})

app.use("/",userRouter)
app.all("*splat",(req,res)=> {
    res.status(404).json({status:"error",data:{message:"this resource is not found"}})
})






app.listen(process.env.PORT,()=> {
    console.log(`server listens on port ${process.env.PORT}`)
})