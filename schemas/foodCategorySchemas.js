const { model, Schema } = require("mongoose");

const FoodCategorySchema = new Schema({
  categoryName: {
    type: String,
    required: [true],
  },
  createdAt: {
    type: Date,
  },
  updatedAt: {
    type: Date,
  },
});

const FoodCategoryModel = model("FoodCategory", FoodCategorySchema);

module.exports = FoodCategoryModel;
