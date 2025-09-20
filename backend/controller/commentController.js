const { default: mongoose } = require("mongoose");
const blogModel = require("../model/blogModel");
const userModel = require("../model/userModel");
const { verifyJWT } = require("../utils/token");
const commentModel = require("../model/commentModel");
const { updateBlog } = require("./blogCotroller");


async function commentBlog(req,res){
  try{
    console.log(req.body)
    //    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    //   return res.status(400).json({ message: "Invalid ID format" });
    // }
    const creator=req.user
      const blog = await blogModel.findOne({blogId:req.params.id});
      if(!blog)
      {
         return res.status(404).json({
        success:false,
        message:"blog not found"
      })}
      if(!req.body.desc)
      {
        return res.status(400).json({
        success:false,
        message:"type something"})
      }
      const com=await commentModel.create({...req.body,blogId:blog._id,userId:creator}).then((comment)=>comment.populate({
        path:"userId",
        select:"name email"
      }))
      console.log(com);
      await blogModel.findByIdAndUpdate(blog._id,{$push :{comment:com._id}})
       return res.status(200).json({
        success:true,
        message:"commented",
        comment:com
      })
    }catch (err) {
    console.log("error occured in commenting"+err);
    return res.status(500).json({ message: "not completed task","err":err });
  } 
}

async function deletecommentBlog(req,res){
  try{
      let creator=req.user

       if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }

      const comment = await commentModel.findById(req.params.id).populate({
        path:"blogId",
        select:"creator"
      });
      if(!comment)
      {
         return res.status(404).json({
        success:false,
        message:"comment not found"
      })}
      if(!(creator==comment.userId || creator==comment.blogId.creator))
      {
        return res.status(400).json({
        success:false,
        message:"you cant dlete comment"})
      }
      await blogModel.findByIdAndUpdate(comment.blogId,{$pull :{comment:comment._id}})
      await commentModel.findByIdAndDelete(req.params.id)
       return res.status(200).json({
        success:true,
        message:"comment deleted"})
    }catch (err) {
    console.log("error occured in updating blog"+err);
    return res.status(500).json({ message: "not completed task","err":err });
  } 
}

async function editComment(req,res){
    try{
    let creator=req.user

       if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }

      const comment = await commentModel.findById(req.params.id)
      if(!comment)
      {
         return res.status(404).json({
        success:false,
        message:"comment not found"
      })}
      if(!(creator==comment.userId))
      {
        return res.status(400).json({
        success:false,
        message:"you cant edit comment"})
      }
      await commentModel.findByIdAndUpdate(req.params.id,req.body)
       return res.status(200).json({
        success:true,
        message:"comment updated"})
    }catch (err) {
    console.log("error occured in updating blog"+err);
    return res.status(500).json({ message: "not completed task","err":err });
  } 
}
module.exports={commentBlog,deletecommentBlog,editComment}