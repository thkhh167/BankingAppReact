const { isValidMoney } = require('../utils/money');
const httpError = require('../utils/httpError');

const validateTransfer = (req, res, next) => {
  const recipientId = typeof req.body.recipientId === 'string' ? req.body.recipientId.trim() : '';
  const rawAmount = req.body.amount;
  const amount = typeof rawAmount === 'number'
    ? rawAmount
    : typeof rawAmount === 'string' && rawAmount.trim() !== ''
      ? Number(rawAmount)
      : Number.NaN;

  if (!recipientId) return next(httpError(400, 'Recipient ID is required'));
  if (!isValidMoney(amount, { allowZero: false })) {
    return next(httpError(400, 'Amount must be greater than zero with at most two decimal places'));
  }

  req.validatedBody = { recipientId, amount };
  return next();
};

module.exports = { validateTransfer };
