const { default: mongoose } = require("mongoose");
const userModel = require("../model/userModel.js");
const blogModel = require("../model/blogModel.js");
const bcrypt = require("bcrypt");
const { generateToken, verifyJWT } = require("../utils/token.js");
const transporter = require("../config/nodemailerCofig.js");
const { getAuth } = require("firebase-admin/auth");
const admin = require("firebase-admin");
const fs = require("fs");
const { randomUUID } = require("crypto");
const { uploadImage } = require("../utils/upload_image_tocloud.js");

admin.initializeApp({
  credential: admin.credential.cert({
    type: "service_account",
    project_id: "blogapp-1d882",
    private_key_id: "374e88c1533a0c1fb7efa6e9cf0e048e18b3b4aa",
    private_key:
      "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDhPFpT7IxEaBMI\njTXR9PHpT2v+hxpulnkxNuYWeSeKwkqcj7C2N/2sJ5ZwrFzOrXl6tmkMMMXETIO0\nq8QCSZD9O1czY7T15lvOxiAQAGL2C+9PlKzGEwoEM7jIIVjJbaMIrYXLEwUVoI02\n9Ew5zof+f5TS/O5sqzyhTbxaYRqkkbC7pruSj5GtvPfwDPvGIFMHyIf/AKUcX0Lr\noVfDCzlfENCGRuD7z6wkoRs2u0EYKsiMC5yUIi68EQwG8st6+0nLIqirsV8ZPHJX\ngCyQlJmrulXxTjpmTetCGNC3+l6C+1lySmDvyRzuT9zt3r7BgV87qo9y/QYZFvfY\n44mCbyADAgMBAAECggEAMY55Y1i6/fwWH/4N1u25YjeWz9BDCQzzilgFZPFwOVAJ\nYYwd+eG03zFwoMbTvqedgFntIAEFKm0ZV2GphUVRcN4jEAwCj04JaiPefxbOr0st\n8skIAKbEv+rvX50yr1L/mZOwSd+b8Ue7elljAh8GfgDtKkT7Yo6EjwsPA6W02ntH\n6zgOae3ODWWSPkDglBtCP5sx0Dr2ptekyM6XvpQ7hIeOZCa0UWLtoWiF99M/AmCO\nTV3oGpi3hURxjCH0Plw5odRdWvpXYmggRR6x06r6fhFWTP7l1GelzWtI/0jqQeyz\nfWKYNvL77W+INDNEkLn3P6HMQJejiKqMpearCLPg3QKBgQD7f81Jfqxt0AEMJBDn\nfzGL/FxFBgTyel7nRgiyJBEZmNoAxlRLHgTlfxZ5TGmhbVEOM/A9Y0wtFLY2jDt0\netEm0bImGg7RTPreTqP5xuiNTThz9IjrslxamnTCgl3TkDJ3jEYa4338kXxiP99B\n2Xl+/jVkaDQmJQaS8+dJ8oY/vwKBgQDlRDrHMr+NlgiNdye60PiNs9O0ht27SEcT\n56a3Q+IOpWmrI03//NtUvdf6lIUl4ik+Y5J25Faag4B1FYdai7oug2mnYAuYqKRZ\nGMJeHkNg2XkGpt2iFjqMB2BV2nciiFoOZY7bhlsSS1AQRwSYpY0lEc8uf0caBTr9\nFtmYGjHwvQKBgF2xY+oQXe5fAjTirsV/Vhb/geRY9Ljcq8RfC9hJpXEyx2xodnix\ni0NwEBBKTkPMNNkkskg8WOGmiKdToMapBof+sO6O4JxKoF73TxE7b+FMNk7Ed8nO\n3acHSZ448PljC9oLkQZtX78a+AqmHucqPJ/51iw8wcjAHG3cnXqn9imDAoGBAK1I\nmpyAsONU6PXzf6Xl2FdR+ctSvDiXcpGK3ylZN30WbP2a25OGDEjKjHmq09BEViP/\nom4WO5bhma/lK762KWyKisqk/17M6BsnaZE1knubI6xxZsbhwjKgSKHbU3xYTqje\n/dDShfcX0VXcN48gYcQI5+0e6iCyn1k3chNSiTiJAoGBAMzWm2IPbqlxwg4ECIsa\n28xJc0VFjd3+z8nl9xXROBnzu45+64BCjRC+FRccWQIaBdITA68MhrkKBf06+zE/\nDSIeCsv8maI5IzgnzNd0WeP+JoUPBM38DBg7RJ0eVX8NTuRSudsCxirRuCbWu6Re\n1vknNyBwXCiK5fMu3vlzSTrC\n-----END PRIVATE KEY-----\n",
    client_email:
      "firebase-adminsdk-fbsvc@blogapp-1d882.iam.gserviceaccount.com",
    client_id: "100587345716357980596",
    auth_uri: "https://accounts.google.com/o/oauth2/auth",
    token_uri: "https://oauth2.googleapis.com/token",
    auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
    client_x509_cert_url:
      "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-fbsvc%40blogapp-1d882.iam.gserviceaccount.com",
    universe_domain: "googleapis.com",
  }),
});

const getUser = async (req, res) => {
  try {
    const users = await userModel.find({}).select("-password");
    return res.status(200).json({ users });
  } catch (err) {
    return res
      .status(500)
      .json({ success: false, message: "please try again", error: err });
  }
};

const getUser_id = async (req, res) => {
  try {
    // console.log("hii");
    const user = await userModel.findById(req.params.id);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "user not found" });
    }
    return res.status(200).json({ success: true, message: user });
  } catch (err) {
    return res
      .status(500)
      .json({ success: false, message: "please try again", error: err });
  }
};

async function getuser_byusername(req, res) {
  try {
    const username = req.params.username;
    const user = await userModel
      .findOne({ username: username })
      .populate("saved")
      .populate("followers")
      .populate("following")
      .populate({
        path: "blogs",
        populate: {
          path: "creator",
        },
      });
    return res.status(200).json({
      success: true,
      message: user,
    });
  } catch (err) {
    return res
      .status(500)
      .json({ success: false, message: "please try again", error: err });
  }
}

async function saveBlog(req, res) {
  try {
    const userId = req.user;
    const blogId = req.params.id;
    const blog = await blogModel.findOne({ blogId: blogId });
    const user = await userModel.findById(userId);
    if (user.saved.includes(blog._id)) {
      await userModel.findByIdAndUpdate(userId, { $pull: { saved: blog._id } });
      return res.status(200).json({ success: true, message: "unsaved" });
    } else {
      await userModel.findByIdAndUpdate(userId, { $push: { saved: blog._id } });
      return res.status(200).json({ success: true, message: "saved" });
    }
  } catch (err) {
    return res
      .status(400)
      .json({ success: false, message: "error occured", error: err });
  }
}

async function followUser(req, res) {
  try {
    const userId1 = req.user; //kis user ne follow bheja hai
    const userId2 = req.params.id; //kis user ko follow krna hai
    const user1 = await userModel.findById(userId1);
    const user2 = await userModel.findById(userId2);
    if (user1.following.includes(user2._id)) {
      await userModel.findByIdAndUpdate(userId1, {
        $pull: { following: userId2 },
      });
      await userModel.findByIdAndUpdate(userId2, {
        $pull: { followers: userId1 },
      });
      return res
        .status(200)
        .json({ success: true, message: "unfollowed", user1: user1 });
    } else {
      await userModel.findByIdAndUpdate(userId1, {
        $push: { following: userId2 },
      });
      await userModel.findByIdAndUpdate(userId2, {
        $push: { followers: userId1 },
      });
      return res
        .status(200)
        .json({ success: true, message: "followed", user1: user1 });
    }
  } catch (err) {
    return res
      .status(400)
      .json({ success: false, message: "error occured", error: err });
  }
}

async function googleAuth(req, res) {
  try {
    const { accessToken } = req.body;
    const response = await getAuth().verifyIdToken(accessToken);
    let user = await userModel.findOne({ email: response.email });

    if (user) {
      //already registered

      if (user.googleAuth) {
        const jwstoken = await generateToken({
          email: user.email,
          id: user._id,
        });
        return res.status(200).json({
          success: true,
          message: "user logined",
          user: {
            name: user.name,
            email: user.email,
            blogs: user.blogs,
            username: user.username,
            saved: user.saved,
            _id: user._id,
            verify:true,
            token: jwstoken,
          },
        });
      } else {
        return res.status(400).json({
          success: true,
          message:
            "caant login through google as u have registered already without it",
        });
      }
    }
    let newUser = await userModel.create({
      name: response.name,
      email: response.email,
      googleAuth: true,
      verify: true,
      username:
        response.email.split("@")[0] +
        `${randomUUID().replace(/-/g, "").slice(0, 8)}`,
    });
    const jwstoken = await generateToken({
      email: newUser.email,
      id: newUser._id,
    });
    return res.status(200).json({
      success: true,
      message: "user logined",
      user: {
        name: newUser.name,
        email: newUser.email,
        blogs: newUser.blogs,
        username: newUser.username,
        saved: newUser.saved,
        verify:true,
        _id: newUser._id,
        token: jwstoken,
      },
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: "try again",
      error: err,
    });
  }
}

const verify_user = async (req, res) => {
  try {
    // console.log("hiirtgtre");
    const { verificationtoken } = req.params;
    const verified = await verifyJWT(verificationtoken);
    if (!verified) {
      return res.status(500).json({ success: false, message: "invalid" });
    }
    const { id } = verified;
    const user = await userModel.findByIdAndUpdate(id, { verify: true });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "user not exist",
      });
    }
    return res.status(200).json({
      success: true,
      message: "email verified",
    });
  } catch (err) {
    return res.status(500).json({
      success: true,
      message: "try",
      err: err,
    });
  }
};

const postUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: "enter name" });
    } else if (!email) {
      return res.status(400).json({ success: false, message: "enter email" });
    } else if (!password) {
      return res
        .status(400)
        .json({ success: false, message: "enter password" });
    }
    const checkalreadyregistered = await userModel.findOne({ email: email });
    if (checkalreadyregistered) {
      return res
        .status(400)
        .json({ success: false, message: "user already registered" });
    }
    const username =
      email.split("@")[0] + `${randomUUID().replace(/-/g, "").slice(0, 8)}`;
    const hashed = await bcrypt.hash(password, 10);
    const newUser = await userModel.create({
      name,
      email,
      password: hashed,
      username,
    }); //cant use select here
    const verification_jwstoken = await generateToken({
      email,
      id: newUser._id,
    });
    const sendingEmail = transporter.sendMail({
      from: "shikherkesarwani309@gmail.com",
      to: email,
      subject: "Email Verification",
      text: "Please verify your email",
      html: ` <h1>Click on the link to verify your account
      <a href="http://localhost:5173/verify-email/${verification_jwstoken}">Verify Email</a>`,
    });

    return res.status(200).json({
      success: true,
      message: "Please check email to verify your account",
      // user:{
      //   name:newUser.name,
      //   email:newUser.email,
      //   blogs:newUser.blogs,
      //   _id:newUser._id,
      //   // token:jwstoken
      // },
    });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "please try again" });
  }
};

const loginUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await userModel.findOne({ email: email });
    // if(!user.verify)
    // {
    //    return res.status(500).json({ success: false, message: "first verify" });
    // }
    if (!email) {
      return res.status(400).json({ success: false, message: "enter email" });
    } else if (!password) {
      return res
        .status(400)
        .json({ success: false, message: "enter password" });
    }
    const checkalreadyregistered = await userModel
      .findOne({ email: email })
      .populate("saved")
      .populate("followers")
      .populate("following");
    if (!checkalreadyregistered) {
      return res
        .status(400)
        .json({ success: false, message: "user not exists" });
    }
    const hashPass = checkalreadyregistered.password;
    const val = await bcrypt.compare(password, hashPass);
    if (!val) {
      return res.status(401).json({
        success: false,
        message: "wrong pass",
      });
    }
    const jwstoken = await generateToken({
      email,
      id: checkalreadyregistered._id,
    });
    const userObj = checkalreadyregistered.toObject(); // converts to plain object
    delete userObj.password;
    return res.status(200).json({
      success: true,
      message: "user logined",
      user: { ...userObj, token: jwstoken },
      //   name:checkalreadyregistered.name,
      //   email:checkalreadyregistered.email,
      //   blogs:checkalreadyregistered.blogs,
      //   _id:checkalreadyregistered._id,
      //    saved:checkalreadyregistered.saved,
      //    token:jwstoken
      // },
    });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "please try again" });
  }
};

const deleteUser = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }

    // Find by _id
    const user = await userModel.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const del = await userModel.findByIdAndDelete(req.params.id);
    await blogModel.deleteMany({ creator: del._id });
    return res.status(200).json({
      success: true,
      message: "user deleted",
    });
  } catch (err) {
    return res
      .status(500)
      .json({ success: false, message: "please try again" });
  }
};

const updateUser = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }

    const user = await userModel.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const updateduser = await userModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    return res.status(200).json({
      success: true,
      message: "user updated",
      updatedUser: updateduser,
    });
  } catch (err) {
    return res
      .status(500)
      .json({ success: false, message: "please try again" });
  }
};

async function edituser(req, res) {
  try {
    const userId = req.params.id;
    const token = req.tok;
    const { username, name, bio,profilepic} = req.body;
    console.log(profilepic);
    let image = req.file;
    console.log(image);
    // console.log(image,username,name,bio);
    const user = await userModel.findById(userId);
    user.name = name;
    user.username = username;
    user.bio = bio;
    const checkexist = await userModel.findOne({ username: username });
    if (checkexist && checkexist._id != userId) {
      return res
        .status(500)
        .json({ success: false, message: "username already exists" });
    }
    if(!profilepic)
    {
      if (image) {
        const { secure_url, public_id } = await uploadImage(image.path);
        fs.unlinkSync(image.path);
        user.profilepic = secure_url;
      }
    }
    else
    {
      user.profilepic=null
    }
    user.save();
    userfresh = user.toObject();
    return res
      .status(200)
      .json({
        success: true,
        message: "updated",
        user: { ...userfresh, token },
      });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "please try again" });
  }
}
module.exports = {
  getUser,
  getUser_id,
  postUser,
  deleteUser,
  updateUser,
  loginUser,
  verify_user,
  googleAuth,
  saveBlog,
  followUser,
  getuser_byusername,
  edituser,
};
