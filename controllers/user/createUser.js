const UserModel = require("../../schemas/userSchemas");

const createUser = async (req, res) => {
  const { firstName, email, password } = req.body;
  console.log(`create user controller working`);
  //const {_____} = req.body
  // Allows you to send data to your database by using POST. By sending your data as JSON. You have to write your data in by using raw > Json btw.

  try {
    const data = await UserModel.create({
      firstName: firstName,
      email: email,
      password: password,
      address: address,
      phoneNumber: phoneNumber,
    });

    console.log(data);
    res.json("AAAAAAAAAA");
  } catch (err) {
    res.json(err);
  }
};

module.exports = createUser;
