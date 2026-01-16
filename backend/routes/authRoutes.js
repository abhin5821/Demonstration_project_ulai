const express = require("express");
const { registerUser, loginUser, checkAuth, logout } = require("../controllers/authController");
const { authMiddleware } = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/signup", registerUser);
router.post("/login", loginUser);
router.get("/logout", logout);
router.get("/checkauth", authMiddleware, checkAuth);
router.post("/logout", logout);


module.exports = router;
