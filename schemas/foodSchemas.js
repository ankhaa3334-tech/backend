const { model, Schema } = require("mongoose");

const FoodSchema = new Schema(
  {
    foodName: {
      type: String,
      required: [true, "Food name is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price must be non-negative"],
    },
    image: {
      type: String,
      default: "",
    },
    ingredients: {
      type: String,
      required: [true, "Ingredients are required"],
      trim: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "FoodCategory",
      required: [true, "Category is required"],
    },
  },
  { timestamps: true }
);

const FoodModel = model("Food", FoodSchema);

module.exports = FoodModel;
