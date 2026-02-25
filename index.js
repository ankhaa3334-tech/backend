// 1. npm init -y
// It creates package.json
// 2. npm i express cors
// It creates node_modules and package-lock.jsons

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectToDB = require("./db");
const validateEnv = require("./utils/validateEnv");

const AuthenticationRouter = require("./routes/authentication");
const userRouter = require("./routes/userRoutes");
const foodCategoryRouter = require("./routes/foodCategoryRoutes");
const foodRouter = require("./routes/foodRoutes");

const app = express();
const PORT = process.env.PORT || 999;

validateEnv();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
connectToDB();

app.get("/", async (req, res) => {
  res.status(200).json({ message: "Food delivery backend is running" });
});

app.use("/authentication", AuthenticationRouter);
app.use(`/user`, userRouter);
app.use("/food", foodRouter);
app.use("/foodCategory", foodCategoryRouter);

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
