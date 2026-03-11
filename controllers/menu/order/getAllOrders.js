const FoodOrderModel = require("../../../schemas/foodOrderSchemas");
const ensureLegacyOrderNumbers = require("./ensureLegacyOrderNumbers");

const getAllOrders = async (req, res) => {
  try {
    await ensureLegacyOrderNumbers();

    const orders = await FoodOrderModel.find({})
      .populate("user", "firstName email")
      .populate({ path: "foodOrderItems", populate: { path: "food", select: "foodName price image" } })
      .sort({ orderNumber: -1, createdAt: -1 })
      .lean();

    return res.status(200).json(orders);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch orders", error: error.message });
  }
};

module.exports = getAllOrders;
