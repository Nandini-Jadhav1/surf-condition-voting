const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
  beachId:   { type: mongoose.Schema.Types.ObjectId, ref: 'Beach' },
  waves:     { type: String, enum: ['flat', 'small', 'medium', 'big'] },
  crowd:     { type: String, enum: ['empty', 'quiet', 'medium', 'packed'] },
  wind:      { type: String, enum: ['none', 'light', 'strong'] },
  rating:    { type: Number, min: 1, max: 10 },
  comment:   { type: String, default: '' },
  photo:     { type: String, default: '' },
  username:  { type: String, default: 'Anonymous' },
  location: {
    lat:     { type: Number },
    lng:     { type: Number },
    accuracy:{ type: Number }, // in meters
    address: { type: String, default: '' }
  },
  distanceFromBeach: { type: Number }, // in km
  isNearBeach:       { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Report', ReportSchema);