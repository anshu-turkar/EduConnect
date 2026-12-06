const mongoose = require('mongoose');

const tiffinSchema = new mongoose.Schema({
  serviceName: { type: String, required: true, trim: true, maxlength: 100 },
  monthlyPrice: { type: Number, required: true, min: 0 },
  perDayPrice: { type: Number, required: true, min: 0 },
  foodType: { type: String, required: true, enum: ['Veg', 'Non-Veg'] },
  mealType: { type: String, required: true, enum: ['Lunch', 'Dinner', 'Both'] },
  deliveryLocation: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, trim: true, maxlength: 2000 },
  contactNumber: { type: String, required: true, trim: true },
  images: [{ type: String, required: true }],
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

tiffinSchema.index({ deliveryLocation: 1, monthlyPrice: 1, perDayPrice: 1, foodType: 1, mealType: 1 });

module.exports = mongoose.model('Tiffin', tiffinSchema);
