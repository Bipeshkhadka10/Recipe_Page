const express = require('express');
const app = express();
const cors = require('cors')
const path = require('path')
require('dotenv').config();
const db = require('./config/connectiondb')
const recipeRouter = require('./server/routes/recipe')  


app.use('/uploads',express.static(path.join(__dirname,'uploads')))
// using cors it allows domian to interacts
app.use(cors({
    origin:["http://localhost:5173",
    "https://recipe-page-one-rosy.vercel.app"],
    credentials:true // if use cookies
}))
app.use(express.json());
// recipe Routes
app.use('/',recipeRouter);

// listen server PORT
const PORT = process.env.PORT || 4000 ;
app.listen(PORT,()=>{
    console.log('succesfully server render at port '+PORT)
})