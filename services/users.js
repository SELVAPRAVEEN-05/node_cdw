const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const JWT_SECRET = process.env.SECRET_KEY;

const registerUser = async (data) => {
  const { email, username, password, role } = data;

  const existingUser = await User.findOne({ $or: [{ email }, { username }] });
  if (existingUser) {
    const field = existingUser.email === email ? "Email" : "Username";
    throw new Error(`${field} already exists`);
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = new User({
    email,
    username,
    password: hashedPassword,
    role,
  });

  return await user.save();
};


const loginUser = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) return null;

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return null;

  const token = jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  // Don't send password to client
  const safeUser = { ...user._doc };
  delete safeUser.password;

  return { token, user: safeUser };
};

module.exports = { registerUser, loginUser };
