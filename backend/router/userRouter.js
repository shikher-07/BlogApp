
const {getUser,getUser_id,deleteUser,updateUser,postUser, loginUser, verify_user,googleAuth, saveBlog, followUser, getuser_byusername, edituser} = require("../controller/userController");
const express=require("express");
const verifyUser = require("../middleware/auth");
const upload = require("../utils/multer");
const userRouter = express.Router();

userRouter.get("/users",getUser );
userRouter.get("/users/:id",getUser_id );
userRouter.get("/users/username/:username", getuser_byusername);
userRouter.post("/signup", postUser);
userRouter.post("/signin", loginUser);
userRouter.delete("/users/:id", deleteUser);
userRouter.patch("/users/edit/:id",verifyUser, upload.single("profilepic"), edituser);
userRouter.patch("/users/:id",updateUser);
userRouter.post("/users/save/:id",verifyUser,saveBlog)
userRouter.post("/users/follow/:id",verifyUser,followUser)
userRouter.get("/users/verify_email/:verificationtoken",verify_user)
userRouter.post("/google_auth",googleAuth)
module.exports=userRouter