const express = require("express");

const createUser = require("../controllers/user/createUser");
const loginUser = require("../controllers/authentication/loginUser");
const UserModel = require("../schemas/userSchemas");
const isUserExist = require("../middleware/isUserExist");
const isEmailExist = require("../middleware/emailExist");

const AuthenticationRouter = express.Router();

AuthenticationRouter.post("/login", isUserExist, loginUser);
AuthenticationRouter.post("/signup", isEmailExist, createUser);

module.exports = AuthenticationRouter;
