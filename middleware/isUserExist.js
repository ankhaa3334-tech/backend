// const express = require("express");

// const UserModel = require("../schemas/userSchemas");

// const isUserExist = async (req, res, next) => {
//   const { email } = req.body;

//   if (!email) {
//     res.status(404).json("Email required");
//   }
//   const user = await UserModel.findOne({ email: email });

//   if (!user) {
//     res.status(404).json("User not found");
//   } else {
//     next();
//   }
// };

// module.exports = isUserExist;

const UserModel = require("../schemas/userSchemas");

const isUserExist = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: "Email required" });
    }

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // If everything is good → continue to next middleware
    req.user = user; // optional
    next();
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = isUserExist;
