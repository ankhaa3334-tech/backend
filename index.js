// 1. npm init -y
// It creates package.json
// 2. npm i express cors
// It creates node_modules and package-lock.jsons

const express = require("express");
const cors = require("cors");
const connectToDB = require("./db");
const UserModel = require("./schemas/userSchemas");

const userRouter = require("./routes/userRoutes");

// To import in backend, the syntax is const ___ = require("______ (either path or library")

const app = express();
const PORT = process.env.PORT || 999;

app.use(cors());
app.use(express.json());
connectToDB();

// `/user` = It's the path, and the path is `/user`
// /order = order CRUD (Create, Read, Update, Delete)

app.get("/", async (req, res) => {
  // const { firstName, email, password } = req.body;
  // //const {_____} = req.body
  // // Allows you to send data to your database by using POST. By sending your data as JSON. You have to write your data in by using raw > Json btw.
  // try {
  //   const data = await UserModel.create({
  //     firstName: "qwerty",
  //     email: "test@gmail.com",
  //     password: "12345678",
  //   });
  //   console.log(data);
  //   res.json("AAAAAAAAAA");
  // } catch (err) {
  //   res.json(err);
  // }
});

app.use(`/user`, userRouter);
// app.use("/food", foodRouter);
app.get("get", (req, res) => {
  res.send(`sdfdsfdsfdsfdsfdsfdsfsdfdsf`);
});

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
