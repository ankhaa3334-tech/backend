const express = require("express");
const createFoodCategory = require("../controllers/foodCategory/createFoodCategory");
const deleteFoodCategory = require("../controllers/foodCategory/deleteFoodCategory");
// const getFoodCategory = require("../controllers/foodCategory/deleteFoodCategory");
// const updateFoodCategory = require("../controllers/foodCategory/deleteFoodCategory");

const foodCategoryRouter = express.Router();

// foodCategoryRouter.get("/", getFoodCategory);

// foodCategoryRouter.patch("/", updateFoodCategory);
// foodCategoryRouter.delete("/", deleteFoodCategory);
foodCategoryRouter.post("/", createFoodCategory);

module.exports = foodCategoryRouter;
