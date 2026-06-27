const express = require('express');

const { createTransfer, getTransferHistory } = require('../controllers/transferController');
const authenticate = require('../middleware/authenticate');
const { validateTransfer } = require('../validators/transferValidators');

const router = express.Router();
router.use(authenticate);
router.get('/', getTransferHistory);
router.post('/', validateTransfer, createTransfer);

module.exports = router;
