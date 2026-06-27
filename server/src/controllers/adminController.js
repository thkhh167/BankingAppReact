const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find()
    .select('firstName lastName id email phone balance createdAt')
    .sort({ createdAt: -1 });
  return res.json({ users });
});

module.exports = { getUsers };
