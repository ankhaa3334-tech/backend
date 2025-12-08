const FoodCategoryModel = require("../../schemas/foodCategorySchemas");

const createFoodCategory = async (req, res) => {
  const { categoryName } = req.body;

  try {
    const data = await FoodCategoryModel.create({
      categoryName: categoryName,
    });

    console.log(data);
    res.status(201).json(`Food Category created succesfully: ${data}`);
  } catch (err) {
    res.status(500).json(`Something went wrong, please try again: ${err}`);
  }
};
module.exports = createFoodCategory;
