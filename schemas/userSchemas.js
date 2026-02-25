const { model, Schema } = require("mongoose");
const roles = require("../enum/userRoleEnum");

const UserSchema = new Schema(
  {
    firstName: {
      type: String,
      minlength: [2, "First name length must be at least 2 characters"],
      maxlength: [20, "First name length must be 2 to 20 characters"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password length must be at least 8"],
    },
    address: {
      type: String,
      trim: true,
    },
    phoneNumber: {
      type: String,
      trim: true,
    },
    role: {
      type: String,
      enum: Object.values(roles),
      default: roles.USER,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    ttl: {
      type: Date,
    },
    orderedFoods: [
      {
        type: Schema.Types.ObjectId,
        ref: "Food",
      },
    ],
  },
  { timestamps: true }
);

const UserModel = model("User", UserSchema);

module.exports = UserModel;
