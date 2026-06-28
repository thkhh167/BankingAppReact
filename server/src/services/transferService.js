const mongoose = require('mongoose');

const Transfer = require('../models/Transfer');
const User = require('../models/User');
const httpError = require('../utils/httpError');

const executeTransfer = async ({ sender, recipientId, amount }) => {
  if (sender.id === recipientId) throw httpError(400, 'You cannot transfer money to yourself');

  const session = await mongoose.startSession();
  let createdTransfer;

  try {
    await session.withTransaction(async () => {
      const recipient = await User.findOne({ id: recipientId }).session(session);
      if (!recipient) throw httpError(404, 'Recipient not found');

      const debitedSender = await User.findOneAndUpdate(
        { _id: sender._id, balance: { $gte: amount } },
        { $inc: { balance: -amount } },
        { returnDocument: 'after', runValidators: true, session }
      );
      if (!debitedSender) throw httpError(400, 'Insufficient balance');

      await User.updateOne(
        { _id: recipient._id },
        { $inc: { balance: amount } },
        { runValidators: true, session }
      );

      [createdTransfer] = await Transfer.create(
        [{ sender: sender._id, recipient: recipient._id, amount }],
        { session }
      );
    });

    return Transfer.findById(createdTransfer._id)
      .populate('sender', 'firstName lastName id')
      .populate('recipient', 'firstName lastName id');
  } finally {
    await session.endSession();
  }
};

module.exports = { executeTransfer };
