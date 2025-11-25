const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const usersController = require("../controllers/users.js")

router
    .route("/signup")
    .get(usersController.signUpRender)
    .post(wrapAsync(usersController.signUp));

router
    .route("/login")
    .get(usersController.loginRender)
    .post(saveRedirectUrl,
        passport.authenticate("local", {
            failureRedirect: '/login', failureFlash: true
        }),
        usersController.login
    );


router
    .route("/logout")
    .get(usersController.logOut);

module.exports = router;