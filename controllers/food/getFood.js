const FoodModel = require("../../schemas/foodSchemas");

const getFood = async (req, res) => {
  const { id, foodName } = req.body;

  try {
    if (id) {
      const data = await FoodModel.findById(id);
      res.status(200).json(`food:${data}`);
    } else if (foodName) {
      const data = await FoodModel.findOne({ foodName });
      res.status(200).json(`food: ${data}`);
    } else {
      res.status(404).json(`Please enter either ID or foodName`);
    }
  } catch (err) {
    res.status(500).json(`Something went wrong, please try again ${err}`);
  }
};

module.exports = getFood;
