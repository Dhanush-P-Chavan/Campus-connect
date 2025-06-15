const jwt = require('jsonwebtoken');
require('dotenv').config();
const mongoose = require('mongoose');
const { User } = require('../Model/user');

const authenticate = async (req, res, next) => {
  console.log("==== Entered authenticate middleware ====");
  const token = req.header('x-auth-token');
  console.log(token);

  if (!token) return res.status(401).json({ message: 'No token provided' });

  try {
    console.log("hello world");
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      throw new Error('JWT_SECRET is not configured');
    }
    const decoded = jwt.verify(token, jwtSecret);
    console.log(decoded);
    console.log("Database connection state:", mongoose.connection.readyState);

    // Use findById and await the result
    const user = await User.findById(decoded._id).select('-password');
    console.log("User found:", user); // Add this log to debug

    if (!user) return res.status(401).json({ message: 'User not found' });

    req.user = user; // attach user to request
    next();
  } catch (err) {
    console.error("Authentication error:", err.message);
    res.status(401).json({ message: 'Invalid token or user not found' });
  }
};

module.exports = authenticate;