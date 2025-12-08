const FoodCategoryModel = require("../../schemas/foodCategorySchemas");

const deleteFoodCategory = async (req, res) => {
  const { id } = req.body;
  console.log(id);
  try {
    await FoodCategoryModel.findByIdAndDelete(id);
    res.status(200).json(`Food Category Successfully deleted`);
  } catch (err) {
    res.status;
  }
};
module.exports = deleteFoodCategory;
