const FoodCategoryModel = require("../../schemas/foodCategorySchemas");
const FoodModel = require("../../schemas/foodSchemas");

const getMenu = async (req, res) => {
  try {
    const [categories, foods] = await Promise.all([
      FoodCategoryModel.find({}).sort({ createdAt: -1 }).lean(),
      FoodModel.find({}).sort({ createdAt: -1 }).lean(),
    ]);

    const menu = categories.map((category) => ({
      ...category,
      foods: foods.filter((food) => String(food.category) === String(category._id)),
    }));

    return res.status(200).json(menu);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch menu", error: error.message });
  }
};

module.exports = getMenu;
