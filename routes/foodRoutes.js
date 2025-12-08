const express = require("express");
const createFood = require("../controllers/food/createFood");

const foodRouter = express.Router();

foodRouter.post("/", createFood);

module.exports = foodRouter;
