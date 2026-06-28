const MAX_MONEY = 1_000_000_000;

const hasValidPrecision = (value) => {
  if (!Number.isFinite(value)) {
    return false;
  }

  const cents = value * 100;
  return Math.abs(cents - Math.round(cents)) < Number.EPSILON * 100;
};

const isValidMoney = (value, { allowZero = true } = {}) =>
  hasValidPrecision(value) &&
  value <= MAX_MONEY &&
  (allowZero ? value >= 0 : value > 0);

module.exports = {
  MAX_MONEY,
  hasValidPrecision,
  isValidMoney
};
