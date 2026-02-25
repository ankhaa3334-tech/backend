const FoodModel = require("../../schemas/foodSchemas");

const getFood = async (req, res) => {
  const { id, foodName, category } = req.query;

  try {
    if (id) {
      const data = await FoodModel.findById(id).populate("category");
      if (!data) {
        return res.status(404).json({ message: "Food not found" });
      }
      return res.status(200).json(data);
    }

    if (foodName) {
      const data = await FoodModel.findOne({ foodName }).populate("category");
      if (!data) {
        return res.status(404).json({ message: "Food not found" });
      }
      return res.status(200).json(data);
    }

    const filter = category ? { category } : {};
    const data = await FoodModel.find(filter).populate("category").sort({ createdAt: -1 });
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({
      message: "Something went wrong while fetching food",
      error: err.message,
    });
  }
};

module.exports = getFood;
