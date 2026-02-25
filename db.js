const mongoose = require("mongoose");

const connectToDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error("Missing MONGODB_URI in backend .env");
    }

    await mongoose.connect(uri, { dbName: "FoodDeliveryDB" });
    const activeDbName = mongoose.connection?.db?.databaseName || "unknown";
    console.log(`MongoDB connected (db: ${activeDbName})`);
  } catch (err) {
    console.log("MongoDB connection failed", err);
    throw err;
  }
};

module.exports = connectToDB;
