const mongoose = require('mongoose');

const { isValidMoney } = require('../utils/money');

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },
    id: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 50
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 254
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 30
    },
    passwordHash: {
      type: String,
      required: true,
      select: false
    },
    balance: {
      type: Number,
      default: 1000,
      required: true,
      validate: {
        validator: (value) => isValidMoney(value),
        message: 'Balance must be a non-negative amount with at most two decimal places'
      }
    }
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      transform: (document, result) => {
        delete result.passwordHash;
        return result;
      }
    }
  }
);

module.exports = mongoose.model('User', userSchema);
