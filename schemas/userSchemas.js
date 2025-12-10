//1. Import model and Schema from mongoose
// Schema allows you to define what kind of data types (string, object, number, array etc etc) for your database

const { model, Schema } = require("mongoose");
const roles = require("../enum/userRoleEnum");

const UserSchema = new Schema(
  {
    firstName: {
      type: String,
      minLength: [2, "First name length must be at least 2 characters"],
      maxLength: [20, "First Name length must be 2 to 20 characters"],
    },
    email: {
      type: String,
      required: [true],
    },
    password: {
      type: String,
      required: [true],
      minLength: [8, "Password length must be at least 8"],
    },

    address: {
      type: String,
    },
    phoneNumber: {
      type: String,
    },
    role: {
      type: String,
      enum: Object.values(roles),
      default: roles.USER,
    },
    isVerified: {
      type: Boolean,
    },
  },
  { timestamps: true }
);

const UserModel = model("User", UserSchema);

module.exports = UserModel;
