
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "yourgmail@gmail.com", //deleted
    pass: "your_app_password_here" //deleted
  },
  tls: {
    rejectUnauthorized: false
  }
});
const mailOptions = {
  from: "yourgmail@gmail.com", // deleted 
  to: "yourgmail@gmail.com", //deleted
  subject: "Node.js Test Email",
  text: "Hello from Node.js!"
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log("Error:", error);
  } else {
    console.log("Email sent:", info.response);
  }
});