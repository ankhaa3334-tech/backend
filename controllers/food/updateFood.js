const FoodModel = require("../../schemas/foodSchemas");

const updateFood = async (req, res) => {
  const { id, ...updates } = req.body;

  try {
    if (!id) {
      return res.status(400).json({ message: "Food id is required" });
    }

    const data = await FoodModel.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    }).populate("category");

    if (!data) {
      return res.status(404).json({ message: "Food not found" });
    }

    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({
      message: "Something went wrong while updating food",
      error: err.message,
    });
  }
};

module.exports = updateFood;
