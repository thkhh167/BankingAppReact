const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const httpError = require('../utils/httpError');
const { verifyToken } = require('../utils/jwt');

const authenticate = asyncHandler(async (req, res, next) => {
  const [scheme, token] = (req.get('authorization') || '').split(' ');
  if (scheme !== 'Bearer' || !token) throw httpError(401, 'Authentication required');

  let payload;
  try {
    payload = verifyToken(token);
  } catch (error) {
    throw httpError(401, 'Invalid or expired token');
  }

  const user = await User.findById(payload.sub);
  if (!user) throw httpError(401, 'Authenticated user no longer exists');
  req.user = user;
  return next();
});

module.exports = authenticate;
