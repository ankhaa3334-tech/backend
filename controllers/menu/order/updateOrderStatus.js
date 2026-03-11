const FoodOrderModel = require("../../../schemas/foodOrderSchemas");
const FOOD_ORDER_STATUS = require("../../../enum/foodOrderStatusEnum");

const updateOrderStatus = async (req, res) => {
  const { orderIds, status } = req.body || {};

  if (!Array.isArray(orderIds) || orderIds.length === 0) {
    return res.status(400).json({ message: "orderIds is required" });
  }

  if (!Object.values(FOOD_ORDER_STATUS).includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }

  try {
    await FoodOrderModel.updateMany({ _id: { $in: orderIds } }, { $set: { status } });

    const updatedOrders = await FoodOrderModel.find({ _id: { $in: orderIds } })
      .populate("user", "firstName email")
      .populate({ path: "foodOrderItems", populate: { path: "food", select: "foodName price image" } })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({ message: "Order status updated", orders: updatedOrders });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update order status", error: error.message });
  }
};

module.exports = updateOrderStatus;
