const express = require("express");
const createFood = require("../controllers/food/createFood");
const deleteFood = require("../controllers/food/deleteFood");
const updateFood = require("../controllers/food/updateFood");
const getFood = require("../controllers/food/getFood");

const foodRouter = express.Router();

foodRouter.post("/", createFood);
foodRouter.delete("/", deleteFood);
foodRouter.patch("/", updateFood);
foodRouter.get("/", getFood);

module.exports = foodRouter;
