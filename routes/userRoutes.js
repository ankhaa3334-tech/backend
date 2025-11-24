const express = require("express");
const createUser = require("../controllers/user/createUser");
const getUser = require("../controllers/user/getUser");
const deleteUser = require("../controllers/user/deleteUser");
const updateUser = require("../controllers/user/updateUser");

const userRouter = express.Router();

userRouter.get("/", getUser);

// userRouter.get("/", (req, res) => {
//   res.send("hello GET");
// }); //create

userRouter.patch("/", updateUser);

userRouter.delete("/", deleteUser);

userRouter.post("/", createUser);

// userRouter.post("/", (req, res) => {
//   res.send("hello post");
// });

module.exports = userRouter;

// This is just a file that allows you to easily manage all the features related to users, such as creating and logging into account etc, etc.
