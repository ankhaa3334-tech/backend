const express = require("express");
// User related
const createUser = require("../controllers/user/createUser");
const loginUser = require("../controllers/authentication/loginUser");

const isUserExist = require("../middleware/isUserExist");
const isEmailExist = require("../middleware/emailExist");

const AuthenticationRouter = express.Router();

AuthenticationRouter.post("/login", isUserExist, loginUser);
AuthenticationRouter.post("/signup", isEmailExist, createUser);

//Food Category related
const createFoodCategory = require("../controllers/foodCategory/createFoodCategory");
const isFoodCategoryExist = require("../middleware/isFoodCategoryExist");
const deleteFoodCategory = require("../controllers/foodCategory/deleteFoodCategory");

AuthenticationRouter.post(
  "/foodCategory",
  isFoodCategoryExist,
  createFoodCategory
);

AuthenticationRouter.delete("/foodCategory", deleteFoodCategory);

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
