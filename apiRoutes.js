import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'travelmate_super_secret_key_2026';

// In-Memory Data Store Fallback for standalone server run
const memoryData = {
  destinations: [
    {
      id: "tirupati",
      name: "Tirupati",
      state: "Andhra Pradesh",
      tagline: "Spiritual Capital of Andhra Pradesh",
      description: "Home of Lord Venkateswara Temple on Tirumala Hills.",
      rating: 4.9,
      coordinates: { lat: 13.6288, lng: 79.4192 }
    },
    {
      id: "visakhapatnam",
      name: "Visakhapatnam",
      state: "Andhra Pradesh",
      tagline: "Jewel of the East Coast",
      rating: 4.7,
      coordinates: { lat: 17.6868, lng: 83.2185 }
    }
  ],
  attractions: [
    {
      id: "att-1",
      destinationId: "tirupati",
      name: "Tirumala Venkateswara Temple",
      category: "Temple",
      rating: 4.9,
      timings: "Open 24 Hours",
      entryFee: "Free / ₹300 Special Entry",
      coordinates: { lat: 13.6833, lng: 79.3472 }
    },
    {
      id: "att-2",
      destinationId: "tirupati",
      name: "Sri Padmavathi Ammavari Temple",
      category: "Temple",
      rating: 4.8,
      coordinates: { lat: 13.6146, lng: 79.4475 }
    }
  ],
  hotels: [
    {
      id: "hotel-1",
      destinationId: "tirupati",
      name: "TTD Srinivasam Guest House",
      priceRange: "₹300 - ₹800",
      verified: true,
      phone: "+91 877 2277777"
    }
  ],
  emergency: [
    { name: "National Emergency Helpline", phone: "112" },
    { name: "Tourist Assistance Helpline", phone: "1363" },
    { name: "SVR Ruia Govt Hospital", phone: "+91 877 2286100" }
  ],
  users: []
};

// GET all destinations
router.get('/destinations', (req, res) => {
  res.json({ success: true, count: memoryData.destinations.length, data: memoryData.destinations });
});

// GET single destination by ID
router.get('/destinations/:id', (req, res) => {
  const dest = memoryData.destinations.find(d => d.id === req.params.id);
  if (!dest) return res.status(404).json({ success: false, message: 'Destination not found' });
  res.json({ success: true, data: dest });
});

// GET attractions by destination
router.get('/attractions', (req, res) => {
  const destId = req.query.destinationId || 'tirupati';
  const attractions = memoryData.attractions.filter(a => a.destinationId === destId);
  res.json({ success: true, count: attractions.length, data: attractions });
});

// GET hotels by destination
router.get('/hotels', (req, res) => {
  const destId = req.query.destinationId || 'tirupati';
  const hotels = memoryData.hotels.filter(h => h.destinationId === destId);
  res.json({ success: true, count: hotels.length, data: hotels });
});

// GET emergency contacts
router.get('/emergency', (req, res) => {
  res.json({ success: true, data: memoryData.emergency });
});

// USER REGISTRATION
router.post('/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'All fields required' });
  }

  const existing = memoryData.users.find(u => u.email === email);
  if (existing) {
    return res.status(400).json({ success: false, message: 'User already exists' });
  }

  const newUser = { id: 'u-' + Date.now(), name, email, password };
  memoryData.users.push(newUser);

  res.status(201).json({
    success: true,
    user: { id: newUser.id, name: newUser.name, email: newUser.email },
    token: 'sample-jwt-token-' + newUser.id
  });
});

// USER LOGIN
router.post('/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = memoryData.users.find(u => u.email === email);

  if (!user || user.password !== password) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  res.json({
    success: true,
    user: { id: user.id, name: user.name, email: user.email },
    token: 'sample-jwt-token-' + user.id
  });
});

export default router;
