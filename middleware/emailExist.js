const UserModel = require("../schemas/userSchemas");

const isEmailExist = async (req, res, next) => {
  if (!email) {
    res.status(404).json("Email required");
  }
  const user = await UserModel.findOne({ email: email });

  if (!user) {
    next();
  } else res.status(404).json("User found");
};

module.exports = isEmailExist;
