const mongoose = require('mongoose');

const BeachSchema = new mongoose.Schema({
  name:     String,
  location: String,
  country:  String,
  emoji:    String,
  level:    { type: String, enum: ['Beginner', 'Intermediate', 'Expert'], default: 'Beginner' },
  coords: {
    lat: Number,
    lng: Number
  }
});

module.exports = mongoose.model('Beach', BeachSchema);