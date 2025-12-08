const UserModel = require("../../schemas/userSchemas");

const bcrypt = require("bcrypt");

const SALT_ROUND = 10;

const createUser = async (req, res) => {
  const { email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, SALT_ROUND);
  console.log(hashedPassword, "hashedpassword");

  console.log(`create user controller working`);
  //const {_____} = req.body
  // Allows you to send data to your database by using POST. By sending your data as JSON. You have to write your data in by using raw > Json btw.

  try {
    const data = await UserModel.create({
      email: email,
      password: hashedPassword,
      å,
    });

    console.log(data);
    res.status(201).json(`User created succesfully: ${data}`);
  } catch (err) {
    res.status(500).json(`Something went wrong, please try again: ${err}`);
  }
};

module.exports = createUser;
