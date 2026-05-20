const mongoose = require('mongoose');
require('dotenv').config();
// define connection url

const mongoURL = process.env.DB_local;


mongoose.connect(mongoURL)

const db = mongoose.connection;

// event listner


db.on('connected' , ()=>{
    console.log("connected to mongodb server");
})
db.on('error' , (err)=>{
    console.log("Mongodb connection error: ",err);
})
db.on('disconnected' , ()=>{
    console.log("mongodb disconnected");
})

// export 
module.exports = db;