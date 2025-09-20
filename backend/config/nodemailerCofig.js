const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail", // Or use 'Outlook', 'Yahoo', 'SMTP'
  auth: {
    user: "shikherkesarwani309@gmail.com", // your email
    pass: "rdbs zova aaqh etnf"  // app password (not your real email password)
  }
});

module.exports=transporter
