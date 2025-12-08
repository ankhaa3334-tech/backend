const mongoose = require("mongoose");

const UserModel = require("../../schemas/userSchemas");

const updateUser = async (req, res) => {
  const { id, ...updates } = req.body;
  // add all the schemas next to id. The "...updates" will read all other schemas except id, such as email, password, etc etc

  console.log(id, "ID Update");

  try {
    const data = await UserModel.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });
    // To update the schemas of particular user's details, "findByIdAndUpdate" is used.

    // {new: true} If this code isn;t run, then the datas on MongoDB will not update

    // {runValidators: true} 1. Checks  the rules of your schemas. And if it's within the rules, it allow the changes.            2. Logs the error
    res.status(200).json(`user: ${data}`);
  } catch (err) {
    res.status(500).json(`Something went wrong, please try again ${err}`);
  }
};

module.exports = updateUser;
