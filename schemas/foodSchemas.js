const { model, Schema } = require("mongoose");
const FoodCategoryModel = require("./foodCategorySchemas");

const FoodSchema = new Schema(
  {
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
    category: {
      type: Schema.Types.ObjectId,
      ref: `FoodCategory`,
    },
  },
  { timestamps: true }
);

const FoodModel = model("Food", FoodSchema);

module.exports = FoodModel;
