const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  monthlyRent: { type: Number, required: true, min: 0 },
  location: { type: String, required: true, trim: true, maxlength: 120 },
  roomType: { type: String, required: true, enum: ['Single', 'Sharing', 'PG'] },
  availableSeats: { type: Number, required: true, min: 0, validate: Number.isInteger },
  facilities: [{ type: String, trim: true }],
  description: { type: String, required: true, trim: true, maxlength: 2000 },
  contactNumber: { type: String, required: true, trim: true },
  images: [{ type: String, required: true }],
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

roomSchema.index({ location: 1, monthlyRent: 1, roomType: 1, availableSeats: 1 });

module.exports = mongoose.model('Room', roomSchema);
