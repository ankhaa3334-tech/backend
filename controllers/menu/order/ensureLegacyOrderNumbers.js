const FoodOrderModel = require("../../../schemas/foodOrderSchemas");

const ensureLegacyOrderNumbers = async () => {
  const missingOrders = await FoodOrderModel.find({
    $or: [{ orderNumber: { $exists: false } }, { orderNumber: null }],
  })
    .sort({ createdAt: 1, _id: 1 })
    .select("_id")
    .lean();

  if (!missingOrders.length) {
    return;
  }

  const maxOrderDoc = await FoodOrderModel.findOne({
    orderNumber: { $exists: true, $ne: null },
  })
    .sort({ orderNumber: -1 })
    .select("orderNumber")
    .lean();

  let nextOrderNumber = Number(maxOrderDoc?.orderNumber || 0) + 1;

  for (const order of missingOrders) {
    const result = await FoodOrderModel.updateOne(
      {
        _id: order._id,
        $or: [{ orderNumber: { $exists: false } }, { orderNumber: null }],
      },
      { $set: { orderNumber: nextOrderNumber } }
    );

    if (result.modifiedCount > 0) {
      nextOrderNumber += 1;
    }
  }
};

module.exports = ensureLegacyOrderNumbers;
