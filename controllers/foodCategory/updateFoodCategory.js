const FoodCategoryModel = require("../../schemas/foodCategorySchemas");

const updateFoodCategory = async (req, res) => {
  const { id, categoryName } = req.body;

  if (!id || !categoryName?.trim()) {
    return res.status(400).json({ message: "Category id and categoryName are required" });
  }

  try {
    const normalizedName = categoryName.trim();
    const existingCategory = await FoodCategoryModel.findOne({
      categoryName: normalizedName,
      _id: { $ne: id },
    });

    if (existingCategory) {
      return res.status(409).json({ message: "Category name already exists" });
    }

    const updatedCategory = await FoodCategoryModel.findByIdAndUpdate(
      id,
      { categoryName: normalizedName },
      { new: true }
    );

    if (!updatedCategory) {
      return res.status(404).json({ message: "Food Category not found" });
    }

    return res.status(200).json({ message: "Food Category updated", category: updatedCategory });
  } catch (error) {
    return res.status(500).json({ message: "Error updating food category", error: error.message });
  }
};

module.exports = updateFoodCategory;
