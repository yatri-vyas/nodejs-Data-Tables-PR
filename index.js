import express from "express";
import db from "./config/database.js"
import bodyParser from "body-parser";
import StudentRouter from "./routes/StudentRoutes.js";

const port = 8081;

const app = express();

app.use(bodyParser.urlencoded());

app.use ('/',StudentRouter)

app.listen(port,(error)=>{
    if(!error){
        console.log("server connected .");
    }
})
