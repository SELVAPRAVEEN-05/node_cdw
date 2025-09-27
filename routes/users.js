const express = require("express");
const router = express.Router();

const { register, login, profile } = require("../controllers/users");
const { verifyToken } = require("../middleware/users");

router.post("/register", register);
router.post("/login", login);
router.get("/profile", verifyToken, profile);

module.exports = router;
