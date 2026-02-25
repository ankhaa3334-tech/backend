const FoodModel = require("../schemas/foodSchemas");

const isFoodExist = async (req, res, next) => {
  try {
    const { foodName } = req.body;

    if (!foodName) {
      return res.status(400).json({
        success: false,
        message: "Food name is required",
      });
    }

    const food = await FoodModel.findOne({ foodName });

    if (food) {
      return res.status(409).json({
        success: false,
        message: "Food already exists",
      });
    }

    next();
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error checking food",
      error: err.message,
    });
  }
};

module.exports = isFoodExist;
