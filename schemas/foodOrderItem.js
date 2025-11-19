const { model, Schema } = require("mongoose");

const foodOrderItemSchema = () =>
  new Schema({
    food: {
      type: ObjectId,
    },

    quantity: {
      type: Number,
    },
  });

const FoodOrderItemModel = model("FoodOrderItem", foodOrderItemSchema);

module.exports = FoodOrderItemModel;
