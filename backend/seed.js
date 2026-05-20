const mongoose = require('mongoose');
const Beach = require('./models/Beach');
require('dotenv').config();

const beaches = [
  { name: 'Radhanagar Beach',    location: 'Havelock Island, Andaman',       country: 'India', emoji: '🏝️', level: 'Beginner',     coords: { lat: 11.9833, lng: 92.9667 } },
  { name: 'Palolem Beach',       location: 'Canacona, Goa',                  country: 'India', emoji: '🌴', level: 'Beginner',     coords: { lat: 15.0100, lng: 74.0233 } },
  { name: 'Varkala Beach',       location: 'Thiruvananthapuram, Kerala',      country: 'India', emoji: '🌊', level: 'Intermediate', coords: { lat: 8.7333,  lng: 76.7167 } },
  { name: 'Kovalam Beach',       location: 'Thiruvananthapuram, Kerala',      country: 'India', emoji: '🐚', level: 'Beginner',     coords: { lat: 8.3988,  lng: 76.9784 } },
  { name: 'Calangute Beach',     location: 'North Goa, Goa',                  country: 'India', emoji: '🏄', level: 'Intermediate', coords: { lat: 15.5440, lng: 73.7517 } },
  { name: 'Rushikonda Beach',    location: 'Visakhapatnam, Andhra Pradesh',   country: 'India', emoji: '🌅', level: 'Intermediate', coords: { lat: 17.7833, lng: 83.3833 } },
  { name: 'Marina Beach',        location: 'Chennai, Tamil Nadu',             country: 'India', emoji: '🌞', level: 'Beginner',     coords: { lat: 13.0500, lng: 80.2824 } },
  { name: 'Anjuna Beach',        location: 'North Goa, Goa',                  country: 'India', emoji: '🎵', level: 'Intermediate', coords: { lat: 15.5736, lng: 73.7403 } },
  { name: 'Om Beach',            location: 'Gokarna, Karnataka',              country: 'India', emoji: '🕉️', level: 'Expert',       coords: { lat: 14.5500, lng: 74.3167 } },
  { name: 'Tarkarli Beach',      location: 'Sindhudurg, Maharashtra',         country: 'India', emoji: '🐠', level: 'Beginner',     coords: { lat: 16.0167, lng: 73.4667 } },
  { name: 'Digha Beach',         location: 'Purba Medinipur, West Bengal',    country: 'India', emoji: '🦀', level: 'Beginner',     coords: { lat: 21.6267, lng: 87.5086 } },
  { name: 'Mahabalipuram Beach', location: 'Chengalpattu, Tamil Nadu',        country: 'India', emoji: '🗿', level: 'Intermediate', coords: { lat: 12.6269, lng: 80.1927 } },
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Connected!');
    await Beach.deleteMany();
    await Beach.insertMany(beaches);
    console.log(`${beaches.length} beaches added with coordinates!`);
    process.exit();
  })
  .catch(err => console.log(err));