const { model, Schema } = require("mongoose");

const FoodCategorySchema = new Schema(
  {
    categoryName: {
      type: String,
      required: [true, "Category name is required"],
      unique: true,
      trim: true,
    },
  },
  { timestamps: true }
);

const FoodCategoryModel = model("FoodCategory", FoodCategorySchema);

module.exports = FoodCategoryModel;
