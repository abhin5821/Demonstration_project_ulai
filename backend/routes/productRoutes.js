const express = require("express");
const router = express.Router();
const { authMiddleware } = require("../middleware/authMiddleware");
const { getProducts } = require("../controllers/productController");

router.get("/", authMiddleware, getProducts);

module.exports = router;
