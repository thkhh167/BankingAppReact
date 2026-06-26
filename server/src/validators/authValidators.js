const httpError = require('../utils/httpError');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const cleanString = (value) => (typeof value === 'string' ? value.trim() : '');

const validateRegistration = (req, res, next) => {
  const fields = ['firstName', 'lastName', 'id', 'email', 'phone', 'password'];
  const values = Object.fromEntries(
    fields.map((field) => [
      field,
      field === 'password' && typeof req.body.password === 'string'
        ? req.body.password
        : cleanString(req.body[field])
    ])
  );
  const missingField = fields.find((field) => !values[field]);

  if (missingField) return next(httpError(400, `${missingField} is required`));
  if (!EMAIL_PATTERN.test(values.email) || values.email.length > 254) {
    return next(httpError(400, 'A valid email is required'));
  }
  if (values.password.length < 8 || values.password.length > 128) {
    return next(httpError(400, 'Password must be between 8 and 128 characters'));
  }
  if (values.id.length > 50 || values.firstName.length > 100 || values.lastName.length > 100) {
    return next(httpError(400, 'One or more fields exceed the allowed length'));
  }
  if (values.phone.length > 30) return next(httpError(400, 'Phone exceeds the allowed length'));

  req.validatedBody = values;
  return next();
};

const validateLogin = (req, res, next) => {
  const id = cleanString(req.body.id);
  const password = typeof req.body.password === 'string' ? req.body.password : '';
  if (!id || !password) return next(httpError(400, 'ID and password are required'));
  req.validatedBody = { id, password };
  return next();
};

module.exports = { validateLogin, validateRegistration };
