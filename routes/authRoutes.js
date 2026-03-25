const express = require("express");
const router = express.Router();
const passport = require("passport");

const { signup, logout } = require("../controllers/authController");
const { validateSignup } = require("../utils/validators");

router.get("/login", (req, res) => res.render("login"));

router.get("/signup", (req, res) => res.render("signup"));

router.post("/signup", validateSignup, signup);

router.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/dashboard",
    failureRedirect: "/login",
  })
);

router.get("/logout", (req, res, next) => {
  req.logout(function (err) {
    if (err) return next(err);
    res.redirect("/login");
  });
});

module.exports = router;