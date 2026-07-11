const mongoose = require('mongoose');

const { isValidMoney } = require('../utils/money');

const transferSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    amount: {
      type: Number,
      required: true,
      validate: {
        validator: (value) => isValidMoney(value, { allowZero: false }),
        message: 'Amount must be greater than zero with at most two decimal places'
      }
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

transferSchema.index({ sender: 1, createdAt: -1 });
transferSchema.index({ recipient: 1, createdAt: -1 });

module.exports = mongoose.model('Transfer', transferSchema);
