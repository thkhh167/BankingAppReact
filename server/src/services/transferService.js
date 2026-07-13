const Transfer = require('../models/Transfer');
const User = require('../models/User');
const httpError = require('../utils/httpError');

const executeTransfer = async ({ sender, recipientId, amount }) => {
  if (sender.id === recipientId) throw httpError(400, 'You cannot transfer money to yourself');

  const recipient = await User.findOne({ id: recipientId });
  if (!recipient) throw httpError(404, 'Recipient not found');

  let senderDebited = false;
  let recipientCredited = false;
  try {
    const debitedSender = await User.findOneAndUpdate(
      { _id: sender._id, balance: { $gte: amount } },
      { $inc: { balance: -amount } },
      { returnDocument: 'after', runValidators: true }
    );
    if (!debitedSender) throw httpError(400, 'Insufficient balance');
    senderDebited = true;

    const creditResult = await User.updateOne(
      { _id: recipient._id },
      { $inc: { balance: amount } },
      { runValidators: true }
    );
    if (creditResult.matchedCount !== 1) throw httpError(404, 'Recipient not found');
    recipientCredited = true;

    const createdTransfer = await Transfer.create({
      sender: sender._id,
      recipient: recipient._id,
      amount
    });

    return Transfer.findById(createdTransfer._id)
      .populate('sender', 'firstName lastName id')
      .populate('recipient', 'firstName lastName id');
  } catch (error) {
    if (recipientCredited) {
      await User.updateOne(
        { _id: recipient._id },
        { $inc: { balance: -amount } },
        { runValidators: true }
      );
    }
    if (senderDebited) {
      await User.updateOne(
        { _id: sender._id },
        { $inc: { balance: amount } },
        { runValidators: true }
      );
    }
    throw error;
  }
};

module.exports = { executeTransfer };
