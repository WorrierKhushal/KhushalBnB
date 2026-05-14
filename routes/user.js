const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const {saveRedirectUrl} =  require("../middleware.js");

const userController = require("../controllers/users.js");

//signup short form 
router.route("/signup")
.get( userController.renderSignupForm)
.post(wrapAsync(userController.signup));

// login short form 
router.route("/login")
.get(userController.renderLoginForm)
.post(
    saveRedirectUrl,
    passport.authenticate("local" , {
        failureRedirect : "/login",
        failureFlash: true,
    }),
    userController.login,
);

// logout
router.get("/logout", userController.logout);

// API endpoint to get current user (for React AuthContext)
router.get("/api/user/current", (req, res) => {
  if (req.user) {
    return res.json({
      _id: req.user._id,
      username: req.user.username,
      email: req.user.email
    });
  }
  return res.status(401).json({ error: 'Not authenticated' });
});

module.exports = router;


////  signup
// router.get("/signup" , userController.renderSignupForm);

// router.post("/signup", wrapAsync(userController.signup));


// // login
// router.get("/login", userController.renderLoginForm);
// router.post(
//     "/login",
//     saveRedirectUrl,
//     passport.authenticate("local" , {
//         failureRedirect : "/login",
//         failureFlash: true,
//     }),
//     userController.login,
// );




