const express = require('express');
const user = require('../model/userSchema');
const bcrypt  = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

exports.getuser = async(req,res)=>{
    try {
        const userid = req.params.id;
        const isCheck = await user.findById(userid);
        if(!isCheck){
            return res.status(404).json({
                message:"user not found",
                data:[]
            })
        }else{
            return res.status(200).json({
                message:"user is successfully get",
                data:isCheck.email
            })
        }

        
    } catch (error) {
        
    }

}
exports.signUp =async (req,res)=>{
    const {email,password} = req.body;
    
    try {
        if(!email || !password){
            return res.status(400).json({message:'Email and Password is required'})
        }
        const userinfo = await user.findOne({email});
        if(userinfo){
            return res.status(400).json({message:'Email already exist'})
        }
        console.log(email,password)
        // password hashing
        const hashPassword = await bcrypt.hash(password,10);
        const newuser = new user({email,password:hashPassword})
        const response = await newuser.save();
        // jwttoken auth
        const secretKey = process.env.SECRETKEY;
        console.log(secretKey);
        let token = jwt.sign({email,id:response.id},secretKey,{expiresIn:'1h'})
        if(response){
            
            return res.status(200).json({
                message:"successfully signup",
                token,
                user:response.email,
            })
        } 
    } catch (error) {
         return res.status(500).json({
            message:'server error',
            error: error
        })
    }
}
exports.login = async(req,res)=>{
    const {email,password} = req.body;
    try {
         if(!email || !password){
            return res.status(400).json({message:'Email and Password is required'})
        }
        const userinfo = await user.findOne({email});
        if(userinfo && await bcrypt.compare(password,userinfo.password)){
            let token = jwt.sign({email,id:userinfo.id},process.env.SECRETKEY,{expiresIn:'1h'})
            return res.status(200).json({message:'login successfully',
                token,
                user:userinfo.email
            })
       }
        else{
                return res.status(400).json({message:'invalide creditentials'})
            }

    } catch (error) {
       return res.status(500).json({
            message:'server error',
            error: error
        }) 
    }
}