const FoodModel = require("../../schemas/foodSchemas");

const createFood = async (req, res) => {
  const { foodName, price, ingredients, category, image } = req.body;

  try {
    const data = await FoodModel.create({
      foodName,
      price,
      ingredients,
      category,
      image,
    });

    return res.status(201).json(data);
  } catch (err) {
    if (err.name === "ValidationError" || err.name === "CastError") {
      const details = Object.values(err.errors || {}).map((e) => e.message);
      return res.status(400).json({
        message: "Invalid food payload",
        error: details.length ? details.join(", ") : err.message,
      });
    }

    return res.status(500).json({
      message: "Something went wrong while creating food",
      error: err.message,
    });
  }
};

module.exports = createFood;
