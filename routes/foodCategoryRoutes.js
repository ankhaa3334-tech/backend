const express = require("express");
const createFoodCategory = require("../controllers/foodCategory/createFoodCategory");
const deleteFoodCategory = require("../controllers/foodCategory/deleteFoodCategory");

const foodCategoryRouter = express.Router();

foodCategoryRouter.delete("/", deleteFoodCategory);
foodCategoryRouter.post("/", createFoodCategory);

module.exports = foodCategoryRouter;
