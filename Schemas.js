import mongoose from 'mongoose';

// User Schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'tourist' },
  favorites: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

// Destination Schema
const destinationSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  state: { type: String, required: true },
  tagline: String,
  description: String,
  image: String,
  popular: { type: Boolean, default: false },
  rating: { type: Number, default: 4.8 },
  coordinates: {
    lat: Number,
    lng: Number
  },
  bestTimeToVisit: String,
  avgTemperature: String
});

// Attraction Schema
const attractionSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  destinationId: { type: String, required: true },
  name: { type: String, required: true },
  category: String,
  rating: Number,
  image: String,
  description: String,
  address: String,
  timings: String,
  entryFee: String,
  bestTimeToVisit: String,
  distanceFromCenter: String,
  coordinates: {
    lat: Number,
    lng: Number
  },
  googleMapsUrl: String
});

// Hotel Schema
const hotelSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  destinationId: { type: String, required: true },
  name: { type: String, required: true },
  category: String,
  verified: { type: Boolean, default: true },
  rating: Number,
  priceRange: String,
  image: String,
  address: String,
  facilities: [String],
  phone: String,
  coordinates: {
    lat: Number,
    lng: Number
  }
});

// Restaurant Schema
const restaurantSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  destinationId: { type: String, required: true },
  name: { type: String, required: true },
  cuisine: String,
  isVeg: Boolean,
  rating: Number,
  priceRange: String,
  image: String,
  popularDishes: [String],
  address: String,
  openingHours: String
});

export const User = mongoose.models.User || mongoose.model('User', userSchema);
export const Destination = mongoose.models.Destination || mongoose.model('Destination', destinationSchema);
export const Attraction = mongoose.models.Attraction || mongoose.model('Attraction', attractionSchema);
export const Hotel = mongoose.models.Hotel || mongoose.model('Hotel', hotelSchema);
export const Restaurant = mongoose.models.Restaurant || mongoose.model('Restaurant', restaurantSchema);
