const express=require("express")
const { default: mongoose } = require("mongoose")

const blogSchema=new mongoose.Schema({
    title:{
        type:String,
        trim:true,
        required:true
    },
    description:String,
    content:{
        type:Object,
        required:true
    },
    draft:{
        type:Boolean,
        default:false
    },
    creator:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user'
    },
    image:{
        type:String,
        required:true
    },
    imageId:{
        type:String,
    },
    blogId:{
        type:String,
        required:true,
        unique:true
    },
    likes:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'user'
        }
    ],
    comment:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'comment'
        }
    ],
    
},{timestamps:true})

const blogModel=mongoose.model("blog",blogSchema)
module.exports=blogModel