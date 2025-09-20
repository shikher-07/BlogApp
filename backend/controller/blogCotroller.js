const { default: mongoose } = require("mongoose");
const blogModel = require("../model/blogModel");
const userModel = require("../model/userModel");
const { verifyJWT } = require("../utils/token");
const commentModel = require("../model/commentModel");
const {uploadImage,deleteImage} = require("../utils/upload_image_tocloud");
const fs=require("fs");
const { randomUUID } = require("crypto");

async function createBlog(req,res){
    try {
      const creator=req.user
      const {image,images}=req.files
     if (!req.body.title) {
      return res.status(400).json({ success: false, message: "enter title" });
    } else if (!req.body.description) {
      return res.status(400).json({ success: false, message: "enter description" });
    }
     else if (!req.body.content) {
      return res.status(400).json({ success: false, message: "enter description" });
    }
    const {title,description}=req.body;
    const content=JSON.parse(req.body.content)
    
     const user=await userModel.findById(creator)
     if(!user)
     {
        return res.status(404).json({
        success:false,
        message:"user not found"
    })
     }
     //cloudinary thing
     let imageIndex=0;
    content.blocks.forEach(async (eachBlock)=>{
      if(eachBlock.type=="image")
      {
        const {secure_url,public_id}=await uploadImage(images[imageIndex].path)
        fs.unlinkSync(images[imageIndex].path)
        eachBlock.data.file.url=secure_url
        eachBlock.data.file.imageId=public_id
        imageIndex++
      }
    })
     const {secure_url,public_id}=await uploadImage(image[0].path)
     fs.unlinkSync(image[0].path)
     let uuid = randomUUID().replace(/-/g, "").slice(0, 8);
     const blogIdRaw=`${req.body.title.toLowerCase()} `+uuid
     const blogId=blogIdRaw.replace(/\s+/g, "-")
     const newBlog=await blogModel.create({...req.body,creator:req.user,image:secure_url,imageId:public_id,blogId,content})
     await userModel.findByIdAndUpdate(newBlog.creator, {
  $push: { blogs: newBlog._id }
});
    const ublog=await newBlog.populate("creator")
    return res.status(200).json({
        success:true,
        message:ublog
    })
  } catch (err) {
    console.log("error occured in adding blog",err);
    return res.status(500).json({ message: "not added" });
  }
}

async function getBlog(req,res){
    try {
    const blog=await blogModel.find({draft:false}).populate("creator").populate("comment")
    return res.status(200).json({
        success:true,
        message:blog
    })
  } catch (err) {
    console.log("error occured in getting blog");
    return res.status(500).json({ message: "not added" });
  } 
}

async function getBlog_id(req,res){
  try {
    const blog=await blogModel.find({draft:false,blogId:req.params.blogId}).populate({
      path:"comment",
      populate:{
        path:"userId",
        select:"name email"
      }
    }).populate("creator")
    if(!blog[0])
    {
       return res.status(404).json({
        success:false,
        message:"blog not found"
    })
    }
    return res.status(200).json({
        success:true,
        message:blog
    })
  } catch (err) {
    console.log("error occured in getting blog");
    return res.status(500).json({ message: "cant get blog" });
  } 
}

async function getBlog_searched(req,res)
{
  try{
    const {search}=req.query
    // const blogs=await blogModel.find({title:{$regex:search ,$options:"i"}})//title me search wali cheez ho to ye
    const blogs=await blogModel.find({//ab title description dono ko check krega 
      $or:[
        {title:{$regex:search ,$options:"i"}},
        {description:{$regex:search,$options:"i"}}
      ]
    })
    console.log(blogs);
    return res.status(200).json({
      success:true,
      message:"searched blog",
      blogs:blogs
    })
  }catch(err)
  {
    return res.status(500).json({success:false,message:"glti kr diye"})
  }
}

async function deleteBlog(req,res){
    try {
      const creator=req.user
       if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }
    
    // Find by _id
    const blo= await blogModel.findById(req.params.id);
    if (!blo) {
      return res.status(404).json({ message: "Blog not found" });
    }
    if(!(creator==blo.creator))
    {
      return res.status(500).json({
        success:false,
        message:"you are not authorized"
      })
    }

    const blog=await blogModel.findByIdAndDelete(req.params.id)
    await deleteImage(blog.imageId)
    //1 way) await userModel.findByIdAndUpdate(
    //   blog.creator,
    //   { $pull: { blogs: blog._id } }, // remove blog from array
    //   { new: true } // optional: returns updated document
    // );

    //2 way) user.blogs=await user.blogs.filter((b)=>b.toString()!=req.params.id)
    // user.save()
    const user = await userModel.findById(creator);
if (!user) {
  return res.status(404).json({ message: "User not found" });
}
     const updatedblogs=await user.blogs.filter((b)=>b.toString()!=req.params.id) // 3 way)
     await userModel.findByIdAndUpdate(blog.creator,{ blogs: updatedblogs })

    return res.status(200).json({
        success:true,
        message:"deleted"
    })
  } catch (err) {
    console.log("error occured in deleting blog ",err);
    return res.status(500).json({ message: "not deleted" ,err:err });
  } 
}

async function updateBlog(req,res){
    try{
        const creator=req.user
        const image=req.file
    // Find by _id
   
    // if (!user) {
    //   return res.status(404).json({ message: "User not found" });
    // }
    const blog=await blogModel.findOne({blogId:req.params.id})
    if(!blog)
    {
      return res.status(404).json({
        success:false,
        message:"blog not found"
      })
    }
    if(!(creator==blog.creator))
    {
      return res.status(500).json({
        success:false,
        message:"you are not authorized"
      })
    }
    
     blog.title=req.body.title;
    blog.description=req.body.description
    if(image)
    {
      await deleteImage(blog.imageId)
      const {secure_url,public_id}=await uploadImage(image.path)
     fs.unlinkSync(image.path)
    blog.imageId=public_id
    blog.image=secure_url
    }
    blog.save()
    return res.status(200).json({
        success:true,
        message:blog
    })
    }catch (err) {
    console.log("error occured in updating blog"+err);
    return res.status(500).json({ message: "not updated","err":err });
  } 
} 

async function likeBlog(req,res){
    try{
      let creator=req.user

    //    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    //   return res.status(400).json({ message: "Invalid ID format" });
    // }
      const blog = await blogModel.findOne({blogId:req.params.id});
      if(!blog)
      {
         return res.status(404).json({
        success:false,
        message:"blog not found"
      })}
      if(blog.likes.includes(creator))
      {
        await blogModel.findByIdAndUpdate(blog._id, { $pull: { likes: creator } })
         return res.status(200).json({
        success:true,
        message:"blog disliked"
      })}
      else{
        await blogModel.findByIdAndUpdate(blog._id, { $push: { likes: creator } })
        return res.status(200).json({
        success:true,
        message:"blog liked"})
      }
    }catch (err) {
    console.log("error occured in updating blog"+err);
    return res.status(500).json({ message: "not completed task","err":err });
  } 
}


module.exports={createBlog,getBlog,getBlog_id,deleteBlog,updateBlog,likeBlog,getBlog_searched}