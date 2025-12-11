const FoodCategoryModel = require("../../schemas/foodCategorySchemas");

const getFoodCategory = async (req, res) => {
  console.log("GET request received"); // Added: Log request
  console.log("req.body:", req.body); // Added: Log body

  const { id, categoryName } = req.body || {};

  try {
    if (id) {
      const data = await FoodCategoryModel.findById(id);

      if (!data) {
        return res.status(404).json({ message: "Food category not found" });
      }

      res.status(200).json(data);
    } else if (categoryName) {
      const data = await FoodCategoryModel.findOne({ categoryName });

      if (!data) {
        return res.status(404).json({ message: "Food category not found" });
      }

      res.status(200).json(data);
    } else {
      console.log("Fetching all categories"); // Added: Log before query
      const data = await FoodCategoryModel.find({});
      console.log("Categories found:", data); // Added: Log result
      res.status(200).json(data);
    }
  } catch (err) {
    console.error("Detailed error in getFoodCategory:", err); // Changed: More detailed log
    console.error("Error stack:", err.stack); // Added: Log stack trace
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = getFoodCategory;
