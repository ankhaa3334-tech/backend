const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const UserModel = require("../../schemas/userSchemas");

const SALT_ROUND = 10;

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

const createUser = async (req, res) => {
  const { email, password, firstName, address, phoneNumber } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, SALT_ROUND);

    const user = await UserModel.create({
      email,
      password: hashedPassword,
      firstName,
      address,
      phoneNumber,
    });

    const token = signToken(user);

    return res.status(201).json({
      message: "User created successfully",
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    return res.status(500).json({
      message: "Something went wrong while creating user",
      error: err.message,
    });
  }
};

module.exports = createUser;
