const UserModel = require("../schemas/userSchemas");

const isEmailExist = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email required" });
    }

    const user = await UserModel.findOne({ email });

    if (user) {
      return res.status(409).json({ message: "User already exists" });
    }

    next();
  } catch (error) {
    return res.status(500).json({ message: "Failed to validate email", error: error.message });
  }
};

module.exports = isEmailExist;
