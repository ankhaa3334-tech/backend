const FoodModel = require("../../schemas/foodSchemas");

const updateFood = async (req, res) => {
  const { id, ...updates } = req.body;

  try {
    if (id) {
      const data = await FoodModel.findByIdAndUpdate(id, updates, {
        new: true,
        runValidators: true,
      });
    }

    res.status(200).json(`food Details: ${data}`);
  } catch {
    err;
  }
  {
    res.status(500).json(`Something went wrong, please try again ${err}`);
  }
};

module.exports = updateFood;
