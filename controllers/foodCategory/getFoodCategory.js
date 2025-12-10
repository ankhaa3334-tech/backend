const FoodCategoryModel = require("../../schemas/foodCategorySchemas");

const getFoodCategory = async (req, res) => {
  const { id, categoryName } = req.body;

  try {
    if (id) {
      const data = await FoodCategoryModel.findById(id);
      res.status(200).json(`Food Category: ${data}`);
    } else if (categoryName) {
      const data = await FoodCategoryModel.findOne({ categoryName });
      res.status(200).json(`Food Category: ${data}`);
    }
  } catch (err) {
    console.error("Failed to GET food category", err);
  }
};

module.exports = getFoodCategory;
