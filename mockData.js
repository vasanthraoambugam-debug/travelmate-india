export const sampleDestinations = [
  {
    id: "tirupati",
    name: "Tirupati",
    state: "Andhra Pradesh",
    tagline: "Spiritual Capital of Andhra Pradesh & Home of Lord Venkateswara",
    description: "Tirupati is one of the most celebrated pilgrimage centers in the world. Nestled at the foothills of the sacred Seshachalam Hills, Tirupati attracts millions of international and domestic pilgrims annually to the ancient Tirumala Venkateswara Temple.",
    image: "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=1200&q=80",
    popular: true,
    featured: true,
    rating: 4.9,
    reviewsCount: 18450,
    coordinates: { lat: 13.6288, lng: 79.4192 },
    bestTimeToVisit: "September to March (Pleasant weather & Brahmotsavam festival)",
    avgTemperature: "22°C - 34°C",
    estimatedExpenses: {
      budget: "₹800 - ₹1,500 / day",
      midRange: "₹2,500 - ₹5,000 / day",
      luxury: "₹7,000+ / day"
    },
    cultureAndTraditions: [
      "Traditional South Indian ethnic attire recommended when entering temples (Dhoti/Kurta for men, Saree/Chudidar for women).",
      "World-famous Tirupati Laddu has a Geographical Indication (GI) tag.",
      "Annual Sri Venkateswara Swami Brahmotsavam is celebrated with grand chariot processions."
    ],
    transportation: {
      airport: "Tirupati Airport (TIR) - 15 km from city center with regular flights from major Indian hubs.",
      railway: "Tirupati Main (TPTY) & Renigunta Junction (RU) are major rail connectivity centers.",
      bus: "APSRTC Central Bus Station connects directly to Hyderabad, Chennai, Bengaluru, and Vijayawada. TTD operates free buses across Tirumala."
    },
    shopping: [
      "Gandhi Road Market - Famous for brass idols, copper items, and religious puja articles.",
      "TK Street - Authentic Kalamkari paintings and Andhra wooden handicrafts.",
      "Tirumala Shopping Complex - Devotional souvenirs, photo frames, and wooden toys."
    ]
  },
  {
    id: "visakhapatnam",
    name: "Visakhapatnam",
    state: "Andhra Pradesh",
    tagline: "The Jewel of the East Coast",
    description: "Visakhapatnam (Vizag) is a stunning coastal city blessed with pristine beaches, lush Eastern Ghats hills, submarine museums, and ancient Buddhist sites.",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80",
    popular: true,
    rating: 4.7,
    coordinates: { lat: 17.6868, lng: 83.2185 }
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    tagline: "City of Pearls & Royal Nizam Heritage",
    description: "Famous for the iconic Charminar, Golconda Fort, world-renowned Hyderabadi Biryani, and futuristic HITEC City.",
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80",
    popular: true,
    rating: 4.8,
    coordinates: { lat: 17.3850, lng: 78.4867 }
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    tagline: "Silicon Valley & Garden City of India",
    description: "Vibrant capital of Karnataka featuring lush gardens, historic Bangalore Palace, microbreweries, and mild year-round climate.",
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80",
    popular: true,
    rating: 4.6,
    coordinates: { lat: 12.9716, lng: 77.5946 }
  },
  {
    id: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    tagline: "Gateway to South Indian Culture & Marina Beach",
    description: "Famous for South Indian Carnatic music, Dravidian architecture temples, Marina Beach, and authentic filter coffee.",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
    popular: true,
    rating: 4.5,
    coordinates: { lat: 13.0827, lng: 80.2707 }
  },
  {
    id: "goa",
    name: "Goa",
    state: "Goa",
    tagline: "Sun, Sand & Portuguese Architectural Heritage",
    description: "India's beach paradise boasting golden coastlines, colonial churches, spice plantations, and vibrant nightlife.",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
    popular: true,
    rating: 4.8,
    coordinates: { lat: 15.2993, lng: 74.1240 }
  },
  {
    id: "delhi",
    name: "Delhi",
    state: "Delhi NCR",
    tagline: "Heart of India & Melting Pot of Empires",
    description: "India's capital city blending Mughal monuments like Red Fort & Qutub Minar with bustling street food markets.",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80",
    popular: true,
    rating: 4.7,
    coordinates: { lat: 28.6139, lng: 77.2090 }
  },
  {
    id: "agra",
    name: "Agra",
    state: "Uttar Pradesh",
    tagline: "Home of the Taj Mahal – Symbol of Eternal Love",
    description: "World-famous city housing the magnificent Taj Mahal, Agra Fort, and Mughal architecture masterpieces.",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
    popular: true,
    rating: 4.9,
    coordinates: { lat: 27.1767, lng: 78.0081 }
  },
  {
    id: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    tagline: "The Pink City of Royal Palaces & Forts",
    description: "Capital of Rajasthan famous for Hawa Mahal, Amer Fort, vibrant royal bazaars, and traditional Rajasthani cuisine.",
    image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=800&q=80",
    popular: true,
    rating: 4.8,
    coordinates: { lat: 26.9124, lng: 75.7873 }
  },
  {
    id: "kerala",
    name: "Kerala",
    state: "Kerala",
    tagline: "God's Own Country – Backwaters & Tea Gardens",
    description: "Serene backwaters of Alleppey, misty tea gardens of Munnar, and traditional Ayurvedic wellness retreats.",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
    popular: true,
    rating: 4.9,
    coordinates: { lat: 9.9312, lng: 76.2673 }
  }
];

export const sampleAttractions = [
  {
    id: "att-1",
    destinationId: "tirupati",
    name: "Tirumala Venkateswara Temple",
    category: "Temple",
    rating: 4.9,
    reviewsCount: 15400,
    image: "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=800&q=80",
    description: "The world-famous hilltop temple dedicated to Lord Sri Venkateswara (an incarnation of Vishnu). Located on the 7th peak of Venkatadri Hills in Tirumala, it is one of the richest and most visited religious sites on earth.",
    address: "Tirumala Hill Top, Tirupati District, Andhra Pradesh - 517504",
    timings: "Open 24 Hours (Darshan hours: 3:00 AM - 11:30 PM)",
    entryFee: "Free General Darshan / ₹300 Special Entry Darshan (Online Booking)",
    bestTimeToVisit: "Early morning or late evening (Avoid peak festive weekends if seeking fast darshan)",
    estimatedDuration: "3 - 5 Hours",
    distanceFromCenter: "22 km from Tirupati Bus Stand (Hill Drive via ghat road)",
    coordinates: { lat: 13.6833, lng: 79.3472 },
    googleMapsUrl: "https://maps.google.com/?q=Tirumala+Venkateswara+Temple",
    highlights: ["Gold-plated Ananda Nilayam Gopuram", "Laddu Prasadam", "Srivari Seva", "Holy Pushkarini Lake"]
  },
  {
    id: "att-2",
    destinationId: "tirupati",
    name: "Sri Padmavathi Ammavari Temple",
    category: "Temple",
    rating: 4.8,
    reviewsCount: 4200,
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    description: "Situated in Tiruchanur near Tirupati, this sacred temple is dedicated to Goddess Padmavathi, the divine consort of Lord Venkateswara. Tradition holds that pilgrims should visit Tiruchanur after visiting Tirumala.",
    address: "Tiruchanur, Tirupati, Andhra Pradesh - 517503",
    timings: "5:00 AM - 9:00 PM",
    entryFee: "Free / ₹100 Special Darshan",
    bestTimeToVisit: "Morning hours between 6:00 AM and 10:00 AM",
    estimatedDuration: "1 - 2 Hours",
    distanceFromCenter: "5 km from Tirupati Railway Station",
    coordinates: { lat: 13.6146, lng: 79.4475 },
    googleMapsUrl: "https://maps.google.com/?q=Sri+Padmavathi+Ammavari+Temple+Tiruchanur",
    highlights: ["Lotus Tank (Padmasarovaram)", "Navaratri Celebrations", "Gajavahana Seva"]
  },
  {
    id: "att-3",
    destinationId: "tirupati",
    name: "Kapila Theertham Temple & Waterfalls",
    category: "Temple & Nature",
    rating: 4.7,
    reviewsCount: 2800,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    description: "The only ancient Shiva temple located at the foot of Tirumala Hills. Features a dramatic natural waterfall descending from the steep granite cliff into the sacred Kapila Pushkarini tank.",
    address: "KT Road, Ambedkar Nagar, Tirupati, Andhra Pradesh - 517501",
    timings: "5:00 AM - 8:00 PM",
    entryFee: "Free Entry",
    bestTimeToVisit: "Monsoon & Winter (July to February for full waterfall flow)",
    estimatedDuration: "1 - 2 Hours",
    distanceFromCenter: "3.5 km from City Center",
    coordinates: { lat: 13.6497, lng: 79.4215 },
    googleMapsUrl: "https://maps.google.com/?q=Kapila+Theertham+Tirupati",
    highlights: ["Scenic Waterfall", "Ancient Chola Dynasty Carvings", "Maha Shivaratri Celebrations"]
  },
  {
    id: "att-4",
    destinationId: "tirupati",
    name: "Silathoranam (Natural Rock Arch)",
    category: "Heritage & Geology",
    rating: 4.6,
    reviewsCount: 1950,
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
    description: "A rare geological wonder and National Geological Monument. This natural rock arch formed 1.5 billion years ago and is mythologically linked to Lord Venkateswara's arrival on earth.",
    address: "Near Chakra Theertham, Tirumala Hills, Andhra Pradesh - 517504",
    timings: "6:00 AM - 6:00 PM",
    entryFee: "Free",
    bestTimeToVisit: "Early morning or sunset",
    estimatedDuration: "1 Hour",
    distanceFromCenter: "1 km from Tirumala Main Temple",
    coordinates: { lat: 13.6890, lng: 79.3510 },
    googleMapsUrl: "https://maps.google.com/?q=Silathoranam+Tirumala",
    highlights: ["Precambrian Rock Formation", "Chakra Theertham Park", "Photography Spot"]
  },
  {
    id: "att-5",
    destinationId: "tirupati",
    name: "Chandragiri Fort & Palace",
    category: "Historical Fort",
    rating: 4.7,
    reviewsCount: 2300,
    image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=800&q=80",
    description: "A magnificent 11th-century fort built by the Vijayanagara Empire kings. Features the impressive Raja Mahal palace, Rani Mahal, sound-and-light show, and archaeological museum.",
    address: "Chandragiri Town, Tirupati District, Andhra Pradesh - 517101",
    timings: "9:00 AM - 5:00 PM (Museum closed on Fridays)",
    entryFee: "₹25 for Adults / ₹10 for Children",
    bestTimeToVisit: "4:00 PM to 7:00 PM (Enjoy evening Sound & Light show)",
    estimatedDuration: "2 - 3 Hours",
    distanceFromCenter: "14 km West of Tirupati City",
    coordinates: { lat: 13.6025, lng: 79.3175 },
    googleMapsUrl: "https://maps.google.com/?q=Chandragiri+Fort+Tirupati",
    highlights: ["Raja Mahal Architecture", "Boating Lake", "Light and Sound Show", "Archaeological Museum"]
  },
  {
    id: "att-6",
    destinationId: "tirupati",
    name: "Talakona Waterfalls",
    category: "Nature & Adventure",
    rating: 4.8,
    reviewsCount: 3100,
    image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80",
    description: "The highest waterfall in Andhra Pradesh (270 feet height) surrounded by dense Sri Venkateswara National Park rainforests. Features canopy rope walking, forest trekking, and bio-reserve trails.",
    address: "Sri Venkateswara National Park, Nerabailu, Tirupati District - 516101",
    timings: "6:00 AM - 5:00 PM",
    entryFee: "₹50 Park Entry Fee + Vehicle Parking Fee",
    bestTimeToVisit: "September to January (Post-monsoon full cascade)",
    estimatedDuration: "4 - 6 Hours (Day Excursion)",
    distanceFromCenter: "58 km from Tirupati City",
    coordinates: { lat: 13.8055, lng: 79.2088 },
    googleMapsUrl: "https://maps.google.com/?q=Talakona+Waterfalls",
    highlights: ["270ft Waterfall", "Canopy Walkway", "Trekking Trails", "Medicinal Flora"]
  }
];

export const sampleHotels = [
  {
    id: "hotel-1",
    destinationId: "tirupati",
    name: "TTD Srinivasam & Vishnu Nivasam Complex",
    category: "Pilgrim Guest House",
    verified: true,
    rating: 4.6,
    reviewsCount: 3800,
    priceRange: "₹300 - ₹800 / night",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    address: "Opposite RTC Central Bus Stand, Tirupati - 517501",
    distanceFromAttractions: "Directly opposite Bus Stand, 1 km from Railway Station",
    facilities: ["AC & Non-AC Rooms", "24/7 Security", "Pure Veg Canteen", "Darshan Ticket Counters", "Free Parking"],
    phone: "+91 877 2277777",
    coordinates: { lat: 13.6272, lng: 79.4230 },
    googleMapsUrl: "https://maps.google.com/?q=Srinivasam+Complex+Tirupati"
  },
  {
    id: "hotel-2",
    destinationId: "tirupati",
    name: "Taj Tirupati",
    category: "Luxury 5-Star Hotel",
    verified: true,
    rating: 4.9,
    reviewsCount: 1250,
    priceRange: "₹7,500 - ₹14,000 / night",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
    address: "Tanapalli Cross, Tirupati-Bengaluru Highway, Tirupati - 517501",
    distanceFromAttractions: "6 km from Railway Station, 12 km from Airport",
    facilities: ["Rooftop Pool", "Luxury Spa", "Multi-Cuisine Fine Dining", "Valet Parking", "Fitness Center", "Temple Shuttle"],
    phone: "+91 877 6660000",
    coordinates: { lat: 13.6180, lng: 79.4050 },
    googleMapsUrl: "https://maps.google.com/?q=Taj+Tirupati"
  },
  {
    id: "hotel-3",
    destinationId: "tirupati",
    name: "Fortune Select Grand Ridge",
    category: "4-Star Premium Hotel",
    verified: true,
    rating: 4.7,
    reviewsCount: 2100,
    priceRange: "₹4,500 - ₹8,000 / night",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
    address: "Shilparamam, Tiruchanur Road, Tirupati - 517501",
    distanceFromAttractions: "3 km from Bus Stand, 3 km from Padmavathi Temple",
    facilities: ["Swimming Pool", "High-speed Wi-Fi", "Pure Veg & Multi-Cuisine Restaurants", "Travel Desk"],
    phone: "+91 877 2281888",
    coordinates: { lat: 13.6220, lng: 79.4390 },
    googleMapsUrl: "https://maps.google.com/?q=Fortune+Select+Grand+Ridge+Tirupati"
  },
  {
    id: "hotel-4",
    destinationId: "tirupati",
    name: "Hotel Bhimas Deluxe",
    category: "Budget & Mid-Range",
    verified: true,
    rating: 4.5,
    reviewsCount: 1850,
    priceRange: "₹1,800 - ₹3,200 / night",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
    address: "Near Railway Station, G.Car Street, Tirupati - 517501",
    distanceFromAttractions: "200 meters from Tirupati Railway Station",
    facilities: ["Famous Pure Veg Restaurant", "24/7 Room Service", "Travel Booking Desk", "AC Deluxe Rooms"],
    phone: "+91 877 2225521",
    coordinates: { lat: 13.6295, lng: 79.4180 },
    googleMapsUrl: "https://maps.google.com/?q=Hotel+Bhimas+Deluxe+Tirupati"
  }
];

export const sampleRestaurants = [
  {
    id: "rest-1",
    destinationId: "tirupati",
    name: "Tirupati Laddu & Prasadam Counter (Tirumala)",
    cuisine: "Traditional Temple Prasadam",
    isVeg: true,
    rating: 5.0,
    reviewsCount: 25000,
    priceRange: "₹50 - ₹100",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    popularDishes: ["Srivari Big Laddu", "Daddojanam (Curd Rice)", "Pulihora (Tamarind Rice)", "Ven Pongal"],
    address: "Laddu Distribution Complex, Tirumala Hill Top",
    openingHours: "Open 24 Hours",
    coordinates: { lat: 13.6840, lng: 79.3480 }
  },
  {
    id: "rest-2",
    destinationId: "tirupati",
    name: "Bhimas Paradise Restaurant",
    cuisine: "Authentic South Indian & Andhra Thali",
    isVeg: true,
    rating: 4.8,
    reviewsCount: 4500,
    priceRange: "₹150 - ₹350 per person",
    image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80",
    address: "Renigunta Road, Near Central Bus Stand, Tirupati",
    openingHours: "6:30 AM - 10:30 PM",
    popularDishes: ["Full Andhra Banana Leaf Meals", "Ghee Karam Dosa", "Filter Coffee", "Poori Masala"],
    coordinates: { lat: 13.6260, lng: 79.4260 }
  },
  {
    id: "rest-3",
    destinationId: "tirupati",
    name: "Minerva Coffee Shop & Restaurant",
    cuisine: "South Indian Tiffin & North Indian Veg",
    isVeg: true,
    rating: 4.6,
    reviewsCount: 2900,
    priceRange: "₹200 - ₹450 per person",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    address: "Hotel Minerva Grand, Renigunta Road, Tirupati",
    openingHours: "7:00 AM - 11:00 PM",
    popularDishes: ["Rava Dosa", "Paneer Butter Masala", "Kumbakonam Filter Coffee", "Sambar Vada"],
    coordinates: { lat: 13.6245, lng: 79.4310 }
  },
  {
    id: "rest-4",
    destinationId: "tirupati",
    name: "Woodside Multi-Cuisine Restaurant",
    cuisine: "Indian, Chinese & Continental (Non-Veg available)",
    isVeg: false,
    rating: 4.5,
    reviewsCount: 1600,
    priceRange: "₹300 - ₹700 per person",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    address: "Air Bypass Road, Near West Church, Tirupati",
    openingHours: "11:30 AM - 11:00 PM",
    popularDishes: ["Andhra Special Chicken Biryani", "Apollo Fish", "Dragon Chicken", "Butter Naan"],
    coordinates: { lat: 13.6330, lng: 79.4100 }
  }
];

export const sampleEmergencyContacts = [
  {
    id: "em-1",
    name: "National Emergency Helpline",
    category: "Helpline",
    phone: "112",
    description: "Single toll-free number for Police, Fire, and Rescue response across India.",
    icon: "ShieldAlert"
  },
  {
    id: "em-2",
    name: "Government Ambulance Service",
    category: "Ambulance",
    phone: "108",
    description: "24/7 Free emergency medical transport and paramedic team.",
    icon: "Ambulance"
  },
  {
    id: "em-3",
    name: "Tourist Assistance Helpline",
    category: "Tourist Help",
    phone: "1363",
    description: "Ministry of Tourism multi-lingual 24x7 helpline for international & domestic tourists.",
    icon: "HelpCircle"
  },
  {
    id: "em-4",
    name: "SVR Ruia Government General Hospital",
    category: "Hospital",
    phone: "+91 877 2286100",
    address: "Alipiri Road, Tirupati, Andhra Pradesh - 517507",
    description: "Largest super-specialty government teaching hospital with 24/7 Trauma Care.",
    coordinates: { lat: 13.6420, lng: 79.4140 },
    icon: "Hospital"
  },
  {
    id: "em-5",
    name: "Tirupati East Police Station",
    category: "Police Station",
    phone: "+91 877 2289100 / 100",
    address: "Kapila Theertham Road, Tirupati - 517501",
    description: "City center police headquarters for emergency assistance and lost & found reporting.",
    coordinates: { lat: 13.6380, lng: 79.4210 },
    icon: "Shield"
  },
  {
    id: "em-6",
    name: "TTD Pilgrim Help Center (Tirumala)",
    category: "Pilgrim Help",
    phone: "+91 877 2277777 / 1800-425-4141",
    address: "Central Enquiry Office, Tirumala",
    description: "24/7 TTD assistance for accommodation, darshan inquiries, lost children, and medical aid.",
    coordinates: { lat: 13.6820, lng: 79.3490 },
    icon: "PhoneCall"
  }
];

export const sampleReviews = [
  {
    id: "rev-1",
    user: "David Miller",
    location: "London, UK",
    type: "International Traveler",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    date: "September 14, 2026",
    comment: "Traveling to Tirupati with TravelMate India made our trip smooth and unforgettable! The step-by-step temple etiquette guide and distance calculator saved us so much time. Highly recommend for any foreigner visiting South India.",
    verified: true
  },
  {
    id: "rev-2",
    user: "Ananya Sharma",
    location: "Bengaluru, India",
    type: "Family Trip",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    date: "August 28, 2026",
    comment: "The 2-Day Travel Planner feature was extremely accurate! We took our elderly parents to Tirumala and Padmavathi temple without hassle. The Telugu translation cards helped communicate with local auto drivers instantly.",
    verified: true
  },
  {
    id: "rev-3",
    user: "Karthik Raja",
    location: "Hyderabad, India",
    type: "Solo Pilgrim",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    rating: 4.8,
    date: "July 19, 2026",
    comment: "Excellent platform! The emergency helpline map and nearby verified veg restaurants like Bhimas Paradise were super helpful. Can't wait to see this expanded across all Indian states.",
    verified: true
  }
];
