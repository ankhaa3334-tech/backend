const { model, Schema } = require("mongoose");

const FoodSchema = () =>
  new Schema({
    foodName: {
      type: String,
      required: [true],
    },
    price: {
      type: Number,
      require: [true],
    },
    image: {
      type: String,
    },
    ingredients: {
      type: String,
      require: [true],
    },

    category: {
      type: ObjectId,
    },
    createdAt: {
      type: Date,
      require: [true],
    },
    updatedAt: {
      type: Date,
      require: [true],
    },
  });

const FoodModel = model("Food", FoodSchema);

module.exports = FoodModel;
