// require("dotenv").config()
const cloudinary = require("cloudinary").v2;
// ✅ Make sure Cloudinary is configured BEFORE calling upload


async function uploadImage(imagePath) {
  try {
        
        console.log(imagePath);
    const result = await cloudinary.uploader.upload(imagePath, {
      folder: "blog app" // ✅ this will auto-create the folder if config is valid
    });
    
    console.log("Uploaded:", result.secure_url);
    return result;
  } catch (err) {
    console.log(err);
    console.log("Upload Error:", err.message);
    throw err;
  }
}
 
async function deleteImage(imageId) {
  try {
    await cloudinary.uploader.destroy(imageId)
  } catch (err) {
    console.log("delete Error:", err.message);
    throw err;
  }
}
module.exports = {uploadImage,deleteImage};
