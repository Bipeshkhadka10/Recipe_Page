const express = require('express')
const recipe = require('../model/recipeSchema');


exports.getRecipes =async(req,res)=>{
    try {
        
        const recipeData = await recipe.find();
        console.log(`found ${recipeData.length} data`)
            if(recipeData.length == 0){
           return res.status(404).json({
                message:'no recipe found not added yet',
                data:[]
        })
        }else{
            return res.status(200).json({
                message:'successfully get recipes',
                data:recipeData})
        }
    } catch (error) {
        return res.status(500).json({
            message:'server error',
            error: error
        })
    }
}

exports.getRecipe = async(req,res)=>{
    const recipeId = req.params.id;
    try {
        const recipeData = await recipe.findById(recipeId);
        if(!recipeData){
            return res.status(404).json({
                message:'recipe not found',
                data:[]
            })
        }else{
            return res.status(200).json({
                message:`successfully get recipe ${recipeId}`,
                data:recipeData
            })
        }
        
    } catch (error) {
        return res.status(500).json({
            message:'server error',
            error: error
        })
    }
}

exports.addRecipe = async (req,res)=>{
    
    const Data = req.body
    const fileDetail = req.file;
     console.log("filename:",fileDetail,"data:",Data);
     if(!fileDetail){
        return res.status(400).json({message: "Image is required"})
    }
   
    console.log(fileDetail)
    try {
        const newRecipe = new recipe({
            title:Data.title,
            ingredient:Data.ingredient,
            instructions:Data.instructions,
            coverImage: fileDetail.originalname,
            duration:Data.duration,
            createdBy:req.user.id
        });
        const response = await newRecipe.save();
        console.log("saved data:",response);
        return res.status(200).json({
            message:'successfully added recipe',
            data:response
        })
    } catch (error) {
        return res.status(500).json({
            message:'server error',
            error: error
        })
    }
}

exports.editRecipe = async (req,res)=>{
    const recipeId = req.params.id;
    try {
        const recipeData = await recipe.findById(recipeId); 
        if(!recipeData){
            return res.status(404).json({
                message:'no recipe found',
                data:[]
            });
        }
        
        const coverImage = req.file? req.file.originalname : recipeData.coverImage ;
        const newdata = await recipe.findByIdAndUpdate(recipeId,{...req.body,coverImage},{
            new:true,
            runValidators:true
        })
        if(!newdata){
             return res.status(404).json({
                message:'no recipe found',
                data:[]
            })
        }else{
            return res.status(200).json({
                message:'successfully updated recipe',
            data:newdata})
        }
    } catch (error) {
        console.error("Error in editRecipe:", error); 
        return res.status(500).json({
            message: 'Server error',
            error: error.message,
        });
}

}

exports.deleteRecipe =async (req,res)=>{
    const recipeId = req.params.id;
    try {
        const response = await recipe.findByIdAndDelete(recipeId);
        if(!response){
            return res.status(404).json({
                message:'no recipe found',
                data:[]
            })
        }else{
            return res.status(200).json({
                message:'successfully deleted recipe',
                data:response})
        }
    } catch (error) {
        return res.status(500).json({
            message:'server error',
            error: error
        })
    }

}
