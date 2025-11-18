const express = require("express");
const createUser = require("../controllers/user/createUser");
const getUser = require("../controllers/user/getUser");

const userRouter = express.Router();

userRouter.get("/", getUser);

userRouter.get("/", (req, res) => {
  res.send("hello GET");
}); //create

userRouter.put("/", (req, res) => {
  res.send("hello update");
});

userRouter.delete("/", (req, res) => {
  res.send("hello delete");
});

userRouter.post("/", (req, res) => {
  res.send("hello post");
});

module.exports = userRouter;
