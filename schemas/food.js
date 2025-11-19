const { model, Schema } = require("mongoose");

const FoodSchema = () =>
  new Schema({
    foodName: {
      type: String,
      required: [true],
    },
    price: {
      type: Number,
    },
    image: {
      type: String,
    },
    ingredients: {
      type: String,
    },

    category: {
      type: ObjectId,
    },
    createdAt: {
      type: Date,
    },
    updatedAt: {
      type: Date,
    },
  });

const FoodModel = model("Food", FoodSchema);

module.exports = FoodModel;
