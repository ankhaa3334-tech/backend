const { model, Schema } = require("mongoose");

const foodOrderStatusEnumSchema = () =>
  new Schema({
    PENDING: {
      type: PENDING,
    },
    CANCELLED: {
      type: CANCELLED,
    },
    DELIVERED: {
      type: DELIVERED,
    },
  });

const foodOrderStatusEnumModel = model(
  "FoodOrderStatusEnum",
  foodOrderStatusEnumSchema
);

module.exports = foodOrderStatusEnumModel;
