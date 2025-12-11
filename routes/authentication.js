const express = require("express");
const AuthenticationRouter = express.Router();
// User related
const createUser = require("../controllers/user/createUser");
const loginUser = require("../controllers/authentication/loginUser");

const isUserExist = require("../middleware/isUserExist");
const isEmailExist = require("../middleware/emailExist");

AuthenticationRouter.post("/login", isUserExist, loginUser);
AuthenticationRouter.post("/signup", isEmailExist, createUser);

//Food Category related
const createFoodCategory = require("../controllers/foodCategory/createFoodCategory");
const isFoodCategoryExist = require("../middleware/isFoodCategoryExist");
const deleteFoodCategory = require("../controllers/foodCategory/deleteFoodCategory");
const getFoodCategory = require("../controllers/foodCategory/getFoodCategory");

AuthenticationRouter.post(
  "/foodCategory",
  isFoodCategoryExist,
  createFoodCategory
);

AuthenticationRouter.delete("/foodCategory", deleteFoodCategory);
AuthenticationRouter.get("/foodCategory", getFoodCategory);

// Food related

const isFoodExist = require("../middleware/isFoodExist");
const createFood = require("../controllers/food/createFood");
const deleteFood = require("../controllers/food/deleteFood");
const updateFood = require("../controllers/food/updateFood");
const getFood = require("../controllers/food/getFood");

AuthenticationRouter.post("/food", isFoodExist, createFood);

AuthenticationRouter.delete("/food", deleteFood);

AuthenticationRouter.patch("/food", updateFood);

module.exports = AuthenticationRouter;
