const express = require('express');
const router = express.Router();
const passport = require('passport');
const localStrategy = require('passport-local');
const userModel = require('./users');
const upload = require("./multer")
const postModel = require("./posts");

passport.use(new localStrategy(userModel.authenticate()));

router.get("/", (req, res) => {
  res.render("index");
});
router.get("/login", (req, res) => {
  res.render("login", {error:req.flash('error')});
});


router.get("/profile", isLoggedIn, async (req, res) => {
  const user = await userModel.findOne({ username: req.user.username })
  .populate("posts");
  res.render("profile", { user});
});

router.get("/feed", (req, res) => {
  res.render("feed", {error: req.flash('error')});
});
router.post("/upload", isLoggedIn, upload.single('file'), async(req, res) => {
  if(!req.file){
    return res.status(400).send("Please upload a file");
  }
  const user = await userModel.findOne({ username: req.session.passport.user });
  let post = await postModel.create({
    image: req.file.filename,
    postText: req.body.imagecaption,
    user: user._id
  })
  user.posts.push(post._id);
  await user.save();
  res.redirect("/profile");
  
})

// Register route (POST)
router.post("/register", (req, res) => {
  const { username, email, fullName, password } = req.body;
  const userData = new userModel({ username, email, fullName });

  userModel.register(userData, password).then(function() {
    passport.authenticate("local")(req, res, function() {
      res.redirect("/profile");
    });
  }).catch(err => {
    res.status(500).send("Error registering user: " + err.message);
  });
  
});

// Login route (POST)
router.post("/login", passport.authenticate("local", {
  successRedirect: "/profile",
  failureRedirect: "/login",
  failureFlash: true
}));

// Logout route
router.get("/logout", (req, res, next) => {
  req.logout(function(err) {
    if (err) return next(err);
    res.redirect('/login');
  });
});

// Middleware to protect routes
function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.redirect('/login');
}

module.exports = router;
