const httpError = require('../utils/httpError');

const authorizeAdmin = (req, res, next) => {
  if (req.user.id !== (process.env.ADMIN_ID || '123')) {
    return next(httpError(403, 'Administrator access required'));
  }

  return next();
};

module.exports = authorizeAdmin;
