const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    duration:{
        type:String,
        required:true
    },

    ingredient:{
        type:String,
        required:true
    },

    instructions:{
        type:String,
        required:true
    },
    coverImage:{
        type:String,
        
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user'
    }
},{timestamps:true});


const recipe = mongoose.model('recipe',recipeSchema);

module.exports = recipe;