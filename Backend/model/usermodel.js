

import mongoose from 'mongoose'

const userschema = mongoose.Schema({
    name:{type:String,required:true},
    lastname:{type:String,require:true},
    email:{type:String,required:true,unique:true}, 
    password:{type:String,required:true}

})

const usermodel = mongoose.model("newusers",serschema)

export default usermodel;