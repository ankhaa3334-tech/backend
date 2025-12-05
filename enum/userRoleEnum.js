const { model, Schema } = require("mongoose");

const UserRoleEnumSchema = () =>
  new Schema({
    USER: {
      type: USER,
    },

    ADMIN: {
      type: ADMIN,
    },
  });

const UserRoleEnumModel = model("UserRoleEnum", UserRoleEnumSchema);

module.exports = UserRoleEnumModel;
