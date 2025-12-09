const { model, Schema } = require("mongoose");
const FoodCategoryModel = require("./foodCategorySchemas");

const FoodSchema = new Schema({
  foodName: {
    type: String,
    required: true,
  },
  price: {
    type: String,
    required: true,
  },
  image: {
    type: String,
  },
  ingredients: {
    type: String,
    required: true,
  },

  createdAt: {
    type: Date,
  },
  updatedAt: {
    type: Date,
  },
  category: {
    type: Schema.Types.ObjectId,
    ref: `FoodCategory`,
  },
});

const FoodModel = model("Food", FoodSchema);

module.exports = FoodModel;
