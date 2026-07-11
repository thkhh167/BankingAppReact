const express = require('express');

const { getCurrentUser, login, register } = require('../controllers/authController');
const authenticate = require('../middleware/authenticate');
const { validateLogin, validateRegistration } = require('../validators/authValidators');

const router = express.Router();
router.post('/register', validateRegistration, register);
router.post('/login', validateLogin, login);
router.get('/me', authenticate, getCurrentUser);

module.exports = router;
