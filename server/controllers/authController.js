const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

exports.register = async (req, res) => {
  const { fullName, email, password, role, admissionNumber, staffNumber } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: 'Email already registered' });
  const user = await User.create({ fullName, email, password, role, admissionNumber, staffNumber });
  res.status(201).json({ token: generateToken(user._id), user: { id: user._id, fullName, email, role: user.role } });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }
  res.json({ token: generateToken(user._id), user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role } });
};

exports.me = async (req, res) => res.json(req.user);
