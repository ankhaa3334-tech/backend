const FoodModel = require("../../../schemas/foodSchemas");
const FoodOrderItemModel = require("../../../schemas/foodOrderItemSchemas");
const FoodOrderModel = require("../../../schemas/foodOrderSchemas");
const UserModel = require("../../../schemas/userSchemas");
const FOOD_ORDER_STATUS = require("../../../enum/foodOrderStatusEnum");
const ensureLegacyOrderNumbers = require("./ensureLegacyOrderNumbers");

const getNextOrderNumber = async () => {
  const lastOrder = await FoodOrderModel.findOne({})
    .sort({ orderNumber: -1 })
    .select("orderNumber")
    .lean();

  if (!lastOrder?.orderNumber) {
    return 1;
  }

  return Number(lastOrder.orderNumber) + 1;
};

const createOrder = async (req, res) => {
  const { deliveryAddress, items } = req.body || {};

  if (!deliveryAddress || !deliveryAddress.trim()) {
    return res.status(400).json({ message: "Delivery address is required" });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "Order items are required" });
  }

  try {
    await ensureLegacyOrderNumbers();

    const normalizedItems = items
      .map((item) => ({
        foodId: item?.foodId,
        quantity: Number(item?.quantity || 0),
      }))
      .filter((item) => item.foodId && item.quantity > 0);

    if (!normalizedItems.length) {
      return res.status(400).json({ message: "Order items are invalid" });
    }

    const uniqueFoodIds = [
      ...new Set(normalizedItems.map((item) => String(item.foodId))),
    ];
    const foods = await FoodModel.find({ _id: { $in: uniqueFoodIds } }).lean();

    if (foods.length !== uniqueFoodIds.length) {
      return res.status(400).json({ message: "Some foods do not exist" });
    }

    const foodById = new Map(foods.map((food) => [String(food._id), food]));
    const orderItemsPayload = normalizedItems.map((item) => ({
      food: item.foodId,
      quantity: item.quantity,
    }));

    const orderItems = await FoodOrderItemModel.insertMany(orderItemsPayload);

    const totalPrice = normalizedItems.reduce((sum, item) => {
      const food = foodById.get(String(item.foodId));
      return sum + Number(food?.price || 0) * item.quantity;
    }, 0);

    let order = null;
    let retryCount = 0;

    while (!order && retryCount < 3) {
      const nextOrderNumber = await getNextOrderNumber();

      try {
        order = await FoodOrderModel.create({
          orderNumber: nextOrderNumber,
          user: req.auth.userId,
          deliveryAddress: deliveryAddress.trim(),
          totalPrice,
          status: FOOD_ORDER_STATUS.PENDING,
          foodOrderItems: orderItems.map((item) => item._id),
        });
      } catch (error) {
        if (error?.code === 11000) {
          retryCount += 1;
          continue;
        }
        throw error;
      }
    }

    if (!order) {
      return res
        .status(500)
        .json({ message: "Failed to allocate order number" });
    }

    const orderedFoodIds = uniqueFoodIds;
    await UserModel.findByIdAndUpdate(
      req.auth.userId,
      { $addToSet: { orderedFoods: { $each: orderedFoodIds } } },
      { new: false }
    );

    const populatedOrder = await FoodOrderModel.findById(order._id)
      .populate({
        path: "foodOrderItems",
        populate: { path: "food", select: "foodName price image" },
      })
      .populate("user", "firstName email")
      .lean();

    return res
      .status(201)
      .json({ message: "Order created", order: populatedOrder });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to create order", error: error.message });
  }
};

module.exports = createOrder;
