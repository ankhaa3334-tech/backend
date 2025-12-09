const FoodCategoryModel = require("../schemas/foodCategorySchemas");

const isFoodCategoryExist = async (req, res, next) => {
  try {
    const { categoryName } = req.body;

    if (!categoryName) {
      return res.status(400).json({
        success: false,
        message: "Food Category name is required",
      });
    }

    const foodCategory = await FoodCategoryModel.findOne({
      categoryName: categoryName,
    });

    if (foodCategory) {
      return res.status(409).json({
        success: false,
        message: "Food Category already exists",
      });
    }

    next();
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error checking category",
      error: err.message,
    });
  }
};

module.exports = isFoodCategoryExist;
