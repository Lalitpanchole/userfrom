const mongoose = require('mongoose');

const ContactSchema = new mongoose.Schema({
firstName: { type: String, required: true },
phone: { type: String, required: true },
notes: { type: String }
});

module.exports = mongoose.model('Contact', ContactSchema);