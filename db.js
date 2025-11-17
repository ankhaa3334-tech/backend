const mongoose = require("mongoose");

const connectToDB = async () => {
  try {
    // await mongoose.connect(
    //   "mongodb+srv://FlowArt:Pa03d026$@food-delivery.dycgfvo.mongodb.net/"
    // );
    await mongoose.connect(
      "mongodb+srv://FlowArt:Pa03d026%24@food-delivery.dycgfvo.mongodb.net/FoodDeliveryDB"
    );
    console.log("success");
  } catch (err) {
    console.log("fail", err);
  }
};

module.exports = connectToDB;
