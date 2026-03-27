import mongoose from 'mongoose';
import 'dotenv/config'

async function connectDB(){
    try{
        await mongoose.connect(process.env.DB_URI);
        console.log('MongoDB Connected!');
    }catch(err){
        console.log(err);
    }
}
connectDB();