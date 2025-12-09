const FoodModel = require("../../schemas/foodSchemas");

const deleteFood = async (req, res) => {
  const { id, foodName } = req.body;
  let deletedFood;

  try {
    if (id) {
      deletedFood = await FoodModel.findByIdAndDelete(id);
    } else if (foodName) {
      deletedFood = await FoodModel.findOneAndDelete({ foodName });
    } else {
      return res
        .status(400)
        .json({ message: `Please provide either ID or foodName` });
    }

    if (!deletedFood) {
      return res.status(404).json({ message: "The food was not found" });
    }
    res.status(200).json({ message: "Food is successfully deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Error deleting food",
      error: err.message,
    });
  }
};

module.exports = deleteFood;
