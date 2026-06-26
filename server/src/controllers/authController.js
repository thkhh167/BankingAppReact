const bcrypt = require('bcryptjs');

const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const httpError = require('../utils/httpError');
const { createToken } = require('../utils/jwt');

const register = asyncHandler(async (req, res) => {
  const { firstName, lastName, id, email, phone, password } = req.validatedBody;
  if (id === (process.env.ADMIN_ID || '123')) {
    throw httpError(403, 'This ID is reserved for the administrator');
  }

  const normalizedEmail = email.toLowerCase();
  const existing = await User.findOne({ $or: [{ id }, { email: normalizedEmail }] });
  if (existing) {
    const field = existing.id === id ? 'ID' : 'email';
    throw httpError(409, `An account with that ${field} already exists`);
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ firstName, lastName, id, email: normalizedEmail, phone, passwordHash });
  return res.status(201).json({ token: createToken(user), user });
});

const login = asyncHandler(async (req, res) => {
  const { id, password } = req.validatedBody;
  const user = await User.findOne({ id }).select('+passwordHash');
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw httpError(401, 'Invalid ID or password');
  }

  user.passwordHash = undefined;
  return res.json({ token: createToken(user), user });
});

const getCurrentUser = (req, res) => res.json({ user: req.user });

module.exports = { getCurrentUser, login, register };
