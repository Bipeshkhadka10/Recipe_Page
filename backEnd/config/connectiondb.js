const mongoose = require('mongoose');
require('dotenv').config();

// const URL = process.env.URL;
const URL = process.env.URL_MONGODB_ATLAS

mongoose.connect(URL,{
    useNewUrlParser:true,
    useUnifiedTopology:true
})

const dbConnection = mongoose.connection;

dbConnection.on('connected',()=>{console.log('database connected...')});
dbConnection.on('disconnected',()=>{console.log('filed to connect to database')});
dbConnection.on('error',(error)=>{console.log('error :',error)});

module.exports = dbConnection;
