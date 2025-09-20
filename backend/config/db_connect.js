const mongoose= require("mongoose");
require("dotenv").config()

async function connectDb() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("database connection successful");
  } catch (err) {
    console.log(err);
  }
}

module.exports=connectDb;