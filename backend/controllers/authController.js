const User = require('../models/User');
const jwt = require('jsonwebtoken');
const sendEmail = require('../services/emailService');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'bookvista_secret_key', {
    expiresIn: '30d',
  });
};

const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({ name, email, password });

    if (user) {
      // Send Welcome Email
      await sendEmail({
        email: user.email,
        subject: 'Welcome to BookVista!',
        message: `Hi ${user.name},\n\nWelcome to BookVista! We're excited to have you on board.\n\nHappy Reading!`
      });

      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      // Send Login Alert (optional, but requested)
      await sendEmail({
        email: user.email,
        subject: 'New Login to your BookVista Account',
        message: `Hi ${user.name},\n\nWe noticed a recent login to your BookVista account. If this was you, no action is needed.\n\nRegards,\nThe BookVista Team`
      });

      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerUser, loginUser };
