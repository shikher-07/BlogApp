const { default: mongoose } = require("mongoose");

const commentSchema=new mongoose.Schema({
    desc:String,
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user" 
    },
    blogId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "blog" 
    },
})

const commentModel=mongoose.model("comment",commentSchema)

module.exports=commentModel