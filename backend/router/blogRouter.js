const express=require("express");
const blogModel = require("../model/blogModel");
const { createBlog, getBlog, deleteBlog, updateBlog, likeBlog,getBlog_id,saveBlog, getBlog_searched} = require("../controller/blogCotroller");
const verifyUser = require("../middleware/auth");
const { verifyJWT } = require("../utils/token");
const { commentBlog, deletecommentBlog, editComment } = require("../controller/commentController");
const upload = require("../utils/multer");
const blogRouter = express.Router();

blogRouter.get("/blogs",getBlog);
blogRouter.get("/blogs/:blogId",getBlog_id);
blogRouter.post("/blogs",verifyUser,upload.fields([{name:"image"},{name:"images"}]),createBlog)
blogRouter.post("/blogs/like/:id",verifyUser,likeBlog)
blogRouter.post("/blogs/comment/:id",verifyUser,commentBlog)
blogRouter.delete("/blogs/:id",verifyUser,deleteBlog);
blogRouter.delete("/blogs/deletecomment/:id",verifyUser,deletecommentBlog);
blogRouter.patch("/blogs/:id",verifyUser,upload.single("image"),updateBlog);
blogRouter.patch("/blogs/editcomment/:id",verifyUser,editComment);
blogRouter.get("/searchquery",getBlog_searched);

module.exports=blogRouter