const { model, Schema } = require("mongoose");

const FoodOrderItemSchema = new Schema(
  {
    food: {
      type: Schema.Types.ObjectId,
      ref: "Food",
      required: [true, "Food is required"],
    },
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: [1, "Quantity must be at least 1"],
      default: 1,
    },
  },
  { timestamps: true }
);

const FoodOrderItemModel = model("FoodOrderItem", FoodOrderItemSchema);

module.exports = FoodOrderItemModel;
