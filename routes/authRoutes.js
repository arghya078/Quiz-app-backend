const express = require("express");
const { signup, login, verifyEmail } = require("../controllers/authController");
const upload = require("../middlewares/uploadMiddleware"); // ✅ use your upload middleware

const router = express.Router();

// 📌 Routes
router.post("/signup", upload.single("profilePic"), signup);
router.get("/verify-email", verifyEmail); // expects ?token=...
router.post("/login", login);

module.exports = router;
