const express =require("express")

const UserModel = require("../schemas/userSchemas")

const isUserExist = async(req, res) => {
    const {email} =req.body 

    
    if(!email) {
        res.status(404).json ("Email required")

    }
    const user = await UserModel.findOne ({email: email})

    if (!user) {
        res.status(404).json ("User not found") 
    } else {
      
        next()
    }
}

module.exports = isUserExist