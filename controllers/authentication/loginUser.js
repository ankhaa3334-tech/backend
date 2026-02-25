const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const signToken = (user) =>
  jwt.sign(
    {
      userId: user._id,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET || "dev_jwt_secret_change_me",
    { expiresIn: "7d" }
  );

const loginUser = async (req, res) => {
  const { password } = req.body;
  const { user } = req;

  try {
    const isPasswordMatching = await bcrypt.compare(password, user.password);

    if (!isPasswordMatching) {
      return res.status(400).json({ message: "Password does not match" });
    }

    const token = signToken(user);

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    return res.status(500).json({
      message: "Something went wrong during login",
      error: err.message,
    });
  }
};

module.exports = loginUser;
