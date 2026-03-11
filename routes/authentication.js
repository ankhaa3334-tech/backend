const express = require("express");
const AuthenticationRouter = express.Router();

const createUser = require("../controllers/user/createUser");
const loginUser = require("../controllers/authentication/loginUser");
const isUserExist = require("../middleware/isUserExist");
const isEmailExist = require("../middleware/emailExist");

const createFoodCategory = require("../controllers/foodCategory/createFoodCategory");
const isFoodCategoryExist = require("../middleware/isFoodCategoryExist");
const deleteFoodCategory = require("../controllers/foodCategory/deleteFoodCategory");
const updateFoodCategory = require("../controllers/foodCategory/updateFoodCategory");
const getFoodCategory = require("../controllers/foodCategory/getFoodCategory");

const isFoodExist = require("../middleware/isFoodExist");
const createFood = require("../controllers/food/createFood");
const deleteFood = require("../controllers/food/deleteFood");
const updateFood = require("../controllers/food/updateFood");
const getFood = require("../controllers/food/getFood");

const getMenu = require("../controllers/menu/getMenu");
const uploadDishImage = require("../controllers/media/uploadDishImage");
const verifyToken = require("../middleware/verifyToken");
const requireAdmin = require("../middleware/requireAdmin");
const createOrder = require("../controllers/menu/order/createOrder");
const getMyOrders = require("../controllers/menu/order/getMyOrders");
const getAllOrders = require("../controllers/menu/order/getAllOrders");
const updateOrderStatus = require("../controllers/menu/order/updateOrderStatus");

AuthenticationRouter.post("/login", isUserExist, loginUser);
AuthenticationRouter.post("/signup", isEmailExist, createUser);

AuthenticationRouter.get("/menu", getMenu);
AuthenticationRouter.get("/foodCategory", getFoodCategory);
AuthenticationRouter.get("/food", getFood);

AuthenticationRouter.post("/foodCategory", verifyToken, requireAdmin, isFoodCategoryExist, createFoodCategory);
AuthenticationRouter.delete("/foodCategory", verifyToken, requireAdmin, deleteFoodCategory);
AuthenticationRouter.patch("/foodCategory", verifyToken, requireAdmin, updateFoodCategory);

AuthenticationRouter.post("/food", verifyToken, requireAdmin, isFoodExist, createFood);
AuthenticationRouter.delete("/food", verifyToken, requireAdmin, deleteFood);
AuthenticationRouter.patch("/food", verifyToken, requireAdmin, updateFood);

AuthenticationRouter.post("/upload-image", verifyToken, requireAdmin, uploadDishImage);
AuthenticationRouter.post("/order", verifyToken, createOrder);
AuthenticationRouter.get("/order/my", verifyToken, getMyOrders);
AuthenticationRouter.get("/order", verifyToken, requireAdmin, getAllOrders);
AuthenticationRouter.patch("/order/status", verifyToken, requireAdmin, updateOrderStatus);

module.exports = AuthenticationRouter;
