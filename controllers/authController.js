const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { sendVerificationEmail } = require("../utils/sendEmail");

// 🔑 Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

// 📌 Signup (with profile pic upload)
exports.signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: "User already exists" });

    // Profile picture path if uploaded
    const profilePic = req.file ? `/uploads/${req.file.filename}` : "";

    // Create new user
    user = await User.create({
      name,
      email,
      password,
      role,
      profilePic,
    });

    // Create token
    const token = generateToken(user._id);

    // Log verification URL in console
    await sendVerificationEmail(email, token);

    res.status(201).json({
      message: "Signup successful. Check console for verification URL.",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📌 Verify Email
exports.verifyEmail = async (req, res) => {
  try {
    const { token } = req.query; // example: ?token=abc123

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) return res.status(400).json({ message: "Invalid token" });

    user.isVerified = true;
    await user.save();

    res.json({ message: "Email verified successfully. You can now login." });
  } catch (error) {
    res.status(400).json({ message: "Invalid or expired token" });
  }
};

// 📌 Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    // Check email verification
    if (!user.isVerified)
      return res
        .status(403)
        .json({ message: "Please verify your email before login" });

    // Check password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // ✅ Return safe user data (no password)
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      profilePic: user.profilePic,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
