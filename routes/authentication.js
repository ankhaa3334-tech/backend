const express = require("express");
// User related
const createUser = require("../controllers/user/createUser");
const loginUser = require("../controllers/authentication/loginUser");

const isUserExist = require("../middleware/isUserExist");
const isEmailExist = require("../middleware/emailExist");

const AuthenticationRouter = express.Router();

AuthenticationRouter.post("/login", isUserExist, loginUser);
AuthenticationRouter.post("/signup", isEmailExist, createUser);

module.exports = AuthenticationRouter;
// // Food
// const createFood = require("../controllers/food/createFood")
// const deleteFood = require("../controllers/food/deleteFood");
// const updateFood= require("../controllers/food/updateFood");
// const getFood = require("../controllers/food/getFood");
// //Food Category

// // Food Order

// //
