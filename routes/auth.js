const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

router.post("/signup", async (req, res) => {

 console.log("Signup API called");

 const { name, email, password } = req.body;

 const hashedPassword = await bcrypt.hash(password, 10);

 const user = await User.create({
  name,
  email,
  password: hashedPassword
 });

 const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

 res.json({
  success: true,
  message: "user is created",
  token,
  data: user
 });

});

module.exports = router;