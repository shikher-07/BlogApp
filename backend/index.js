const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
const fs = require("fs");
const connectDb = require("./config/db_connect");
const userRouter = require("./router/userRouter");
const blogRouter = require("./router/blogRouter");
const cloudinaryConfig = require("./config/cloudinaryConfig");
require("dotenv").config()

app.use(express.json());
app.use(cors());

app.use("/api/v1",userRouter)
app.use("/api/v1",blogRouter)

app.listen(process.env.PORT, () => {
  console.log(`server started at ${process.env.PORT}`);
  connectDb();
  cloudinaryConfig()
});
