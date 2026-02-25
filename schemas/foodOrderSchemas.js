const { model, Schema } = require("mongoose");
const FOOD_ORDER_STATUS = require("../enum/foodOrderStatusEnum");

const FoodOrderSchema = new Schema(
  {
    orderNumber: {
      type: Number,
      required: [true, "Order number is required"],
      unique: true,
      min: [1, "Order number must be at least 1"],
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User is required"],
    },
    deliveryAddress: {
      type: String,
      required: [true, "Delivery address is required"],
      trim: true,
    },
    totalPrice: {
      type: Number,
      required: [true, "Total price is required"],
      min: [0, "Total price must be non-negative"],
    },
    status: {
      type: String,
      enum: Object.values(FOOD_ORDER_STATUS),
      default: FOOD_ORDER_STATUS.PENDING,
    },
    foodOrderItems: [
      {
        type: Schema.Types.ObjectId,
        ref: "FoodOrderItem",
      },
    ],
  },
  { timestamps: true }
);

const FoodOrderModel = model("FoodOrder", FoodOrderSchema);

module.exports = FoodOrderModel;
