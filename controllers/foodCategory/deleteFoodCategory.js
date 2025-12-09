const FoodCategoryModel = require("../../schemas/foodCategorySchemas");

const deleteFoodCategory = async (req, res) => {
  const { id, categoryName } = req.body;

  try {
    let deletedCategory;

    if (id) {
      deletedCategory = await FoodCategoryModel.findByIdAndDelete(id);
    } else if (categoryName) {
      deletedCategory = await FoodCategoryModel.findOneAndDelete({
        categoryName,
      });
    } else {
      return res
        .status(400)
        .json({ message: "Please provide either id or categoryName" });
    }

    if (!deletedCategory) {
      return res.status(404).json({ message: "Food Category not found" });
    }

    res.status(200).json({ message: "Food Category successfully deleted" });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Error deleting food category", error: err.message });
  }
};

module.exports = deleteFoodCategory;
