const Transfer = require('../models/Transfer');
const { executeTransfer } = require('../services/transferService');
const asyncHandler = require('../utils/asyncHandler');

const serializeTransfer = (transfer, userId) => {
  const value = transfer.toJSON();
  const sent = value.sender._id.toString() === userId.toString();
  return {
    ...value,
    direction: sent ? 'sent' : 'received',
    counterparty: sent ? value.recipient : value.sender
  };
};

const createTransfer = asyncHandler(async (req, res) => {
  const transfer = await executeTransfer({
    sender: req.user,
    recipientId: req.validatedBody.recipientId,
    amount: req.validatedBody.amount
  });
  return res.status(201).json({ transfer: serializeTransfer(transfer, req.user._id) });
});

const getTransferHistory = asyncHandler(async (req, res) => {
  const transfers = await Transfer.find({
    $or: [{ sender: req.user._id }, { recipient: req.user._id }]
  })
    .sort({ createdAt: -1 })
    .populate('sender', 'firstName lastName id')
    .populate('recipient', 'firstName lastName id');

  return res.json({ transfers: transfers.map((transfer) => serializeTransfer(transfer, req.user._id)) });
});

module.exports = { createTransfer, getTransferHistory };
