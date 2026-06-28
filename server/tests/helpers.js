const bcrypt = require('bcryptjs');

const User = require('../src/models/User');
const { createToken } = require('../src/utils/jwt');

const createUser = async (overrides = {}) => {
  const id = overrides.id || '1001';
  const password = overrides.password || 'password1';
  const user = await User.create({
    firstName: 'Test',
    lastName: 'User',
    id,
    email: overrides.email || `${id}@example.com`,
    phone: overrides.phone || '0500000000',
    balance: overrides.balance === undefined ? 1000 : overrides.balance,
    passwordHash: await bcrypt.hash(password, 4),
    ...overrides,
    password: undefined
  });
  return { user, password, token: createToken(user) };
};

module.exports = { createUser };
