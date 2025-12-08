const FoodModel = require("../../schemas/foodSchemas");

const createFood = async (req, res) => {
  const { foodName, price, ingredients } = req.body;

  try {
    const data = await FoodModel.create({
      foodName: foodName,
      price: price,
      ingredients: ingredients,
    });

    console.log(data);
    res.status(201).json(`Food created successfully`);
  } catch (err) {
    res.status(500).json(`Something went wrong, please try again: ${err}`);
  }
};

module.exports = createFood;
