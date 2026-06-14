import mongoose from "mongoose";

const db = async ()=>{
    try{
        await mongoose.connect('mongodb://localhost:27017/Example');
        console.log("database connect .");
    }
    catch(error){
        console.log(error.message);
    }
}

export default db();