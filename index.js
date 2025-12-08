// 1. npm init -y
// It creates package.json
// 2. npm i express cors
// It creates node_modules and package-lock.jsons

const express = require("express");
const cors = require("cors");
const connectToDB = require("./db");
const UserModel = require("./schemas/userSchemas");

const AuthenticationRouter = require("./routes/authentication");
const userRouter = require("./routes/userRoutes");
const foodCategoryRouter = require("./routes/foodCategoryRoutes");
const foodRouter = require("./routes/foodRoutes");

// To import in backend, the syntax is const ___ = require("______ (either path or library")

const app = express();
const PORT = process.env.PORT || 999;

app.use(cors());
app.use(express.json());
connectToDB();

// `/user` = It's the path, and the path is `/user`
// /order = order CRUD (Create, Read, Update, Delete)

app.get("/", async (req, res) => {});

app.use("/authentication", AuthenticationRouter);
app.use(`/user`, userRouter);
app.use("/food", foodRouter);
app.use("/foodCategory", foodCategoryRouter);

app.get("get", (req, res) => {
  res.send(`sdfdsfdsfdsfdsfdsfdsfsdfdsf`);
});

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
