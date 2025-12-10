const { model, Schema } = require("mongoose");
const FoodOrderStatusEnum = require("../enum/foodOrderStatusEnum");

const foodOrderSchema = () =>
  new Schema(
    {
      user: {
        type: ObjectId,
      },
      totalPrice: {
        type: Number,
      },
      // foodOrderItem: {
      //     type: FoodOrderItem[],
      // }

      status: {
        type: FoodOrderStatusEnum,
      },
    },
    { timestamps: true }
  );

const foodOrderModel = model("FoodOrderModel", foodOrderSchema);

module.exports = foodOrderModel;
