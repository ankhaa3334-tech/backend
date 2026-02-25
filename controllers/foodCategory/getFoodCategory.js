const FoodCategoryModel = require("../../schemas/foodCategorySchemas");

const getFoodCategory = async (req, res) => {
  const { id, categoryName } = req.query;

  try {
    if (id) {
      const data = await FoodCategoryModel.findById(id);
      if (!data) {
        return res.status(404).json({ message: "Food category not found" });
      }
      return res.status(200).json(data);
    }

    if (categoryName) {
      const data = await FoodCategoryModel.findOne({ categoryName });
      if (!data) {
        return res.status(404).json({ message: "Food category not found" });
      }
      return res.status(200).json(data);
    }

    const data = await FoodCategoryModel.find({}).sort({ createdAt: -1 });
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = getFoodCategory;
