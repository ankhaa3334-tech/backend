const UserModel = require("../schemas/userSchemas");

const isUserExist = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: "Email required" });
    }

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // If everything is good → continue to next middleware
    req.user = user; // optional
    next();
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = isUserExist;
