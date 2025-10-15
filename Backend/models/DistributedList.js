const mongoose = require('mongoose');

const DistributedListSchema = new mongoose.Schema({
agent: { type: mongoose.Schema.Types.ObjectId, ref: 'Agent', required: true },
contacts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Contact' }],
uploadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('DistributedList', DistributedListSchema);