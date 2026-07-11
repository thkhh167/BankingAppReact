const express = require('express');

const { getUsers } = require('../controllers/adminController');
const authenticate = require('../middleware/authenticate');
const authorizeAdmin = require('../middleware/authorizeAdmin');

const router = express.Router();
router.use(authenticate, authorizeAdmin);
router.get('/users', getUsers);

module.exports = router;
