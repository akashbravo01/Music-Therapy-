const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    userEmail: { type: String, required: true },
    therapistName: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true }
});

module.exports = mongoose.model('Appointment', appointmentSchema);