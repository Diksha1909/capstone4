const User = require("../models/User");


exports.signup = async (req, res) => {
  try {
    const { username, password } = req.body;
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.send("User already exists");
    }
    await User.create({
      username,
      password
    });
    res.redirect("/login");

  } catch (err) {
    console.log(err);
    res.send("Signup Error");
  }
};

exports.logout = (req, res, next) => {
  req.logout(function (err) {
    if (err) return next(err);
    res.redirect("/login");
  });
};