import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { sampleDestinations, sampleAttractions, sampleHotels, sampleRestaurants, sampleEmergencyContacts } from '../data/mockData';
import { 
  MapPin, 
  Calendar, 
  Thermometer, 
  Clock, 
  DollarSign, 
  PhoneCall, 
  ExternalLink, 
  Star, 
  CheckCircle2, 
  ShieldAlert, 
  Navigation,
  Utensils,
  Hotel,
  ShoppingBag,
  Bus,
  SunMedium,
  Info,
  Heart,
  Share2
} from 'lucide-react';

export const TirupatiHub = ({ onOpenMap, onOpenPlanner }) => {
  const { t } = useLanguage();
  const dest = sampleDestinations.find(d => d.id === 'tirupati');
  const [activeTab, setActiveTab] = useState('attractions');
  const [hotelFilter, setHotelFilter] = useState('all');
  const [selectedAttraction, setSelectedAttraction] = useState(null);

  // Budget Calculator state
  const [calcDays, setCalcDays] = useState(2);
  const [calcStyle, setCalcStyle] = useState('midRange');

  const getEstimatedTotal = () => {
    if (calcStyle === 'budget') return calcDays * 1200;
    if (calcStyle === 'midRange') return calcDays * 3500;
    return calcDays * 8500;
  };

  const filteredHotels = sampleHotels.filter(h => {
    if (hotelFilter === 'verified') return h.verified;
    if (hotelFilter === 'budget') return h.priceRange.includes('300') || h.priceRange.includes('1,800');
    if (hotelFilter === 'luxury') return h.category.includes('5-Star') || h.category.includes('4-Star');
    return true;
  });

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen pb-16">
      {/* Banner Header */}
      <div className="relative py-12 px-4 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">
                <MapPin className="w-4 h-4" />
                <span>{dest.state} • Spiritual Capital of Andhra Pradesh</span>
              </div>
              <h1 className="font-display font-extrabold text-3xl md:text-5xl text-slate-100 tracking-tight">
                Tirupati Travel Guide
              </h1>
              <p className="text-slate-300 text-sm md:text-base mt-2 max-w-3xl leading-relaxed">
                {dest.description}
              </p>
            </div>

            <div className="flex items-center gap-3 w-full lg:w-auto">
              <button
                onClick={onOpenPlanner}
                className="flex-1 lg:flex-none bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 text-slate-950 font-bold px-5 py-3 rounded-xl shadow-lg transition-all text-xs md:text-sm flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Plan Tirupati Trip</span>
              </button>
              <button
                onClick={onOpenMap}
                className="flex-1 lg:flex-none bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold px-5 py-3 rounded-xl transition-all text-xs md:text-sm flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4 text-emerald-400" />
                <span>Open Map</span>
              </button>
            </div>
          </div>

          {/* Quick Stats Chips */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
            <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl flex items-center gap-3">
              <SunMedium className="w-6 h-6 text-amber-400" />
              <div>
                <p className="text-[11px] text-slate-400 font-medium">Avg Weather</p>
                <p className="text-xs font-bold text-slate-200">{dest.avgTemperature}</p>
              </div>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl flex items-center gap-3">
              <Calendar className="w-6 h-6 text-emerald-400" />
              <div>
                <p className="text-[11px] text-slate-400 font-medium">Best Months</p>
                <p className="text-xs font-bold text-slate-200">Sep - March</p>
              </div>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl flex items-center gap-3">
              <DollarSign className="w-6 h-6 text-sky-400" />
              <div>
                <p className="text-[11px] text-slate-400 font-medium">Daily Budget</p>
                <p className="text-xs font-bold text-slate-200">₹800 - ₹3,500</p>
              </div>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl flex items-center gap-3">
              <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
              <div>
                <p className="text-[11px] text-slate-400 font-medium">Traveler Rating</p>
                <p className="text-xs font-bold text-slate-200">4.9 / 5.0 (18.4k)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Tabs Container */}
      <div className="container mx-auto max-w-6xl px-4 mt-6">
        {/* Navigation Tabs Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 no-scrollbar border-b border-slate-800 text-xs md:text-sm font-semibold">
          <button
            onClick={() => setActiveTab('attractions')}
            className={`px-4 py-2.5 rounded-xl whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === 'attractions'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <span>🏛️ Attractions & Temples ({sampleAttractions.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('hotels')}
            className={`px-4 py-2.5 rounded-xl whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === 'hotels'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <span>🏨 Hotels & Choultries ({sampleHotels.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('food')}
            className={`px-4 py-2.5 rounded-xl whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === 'food'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <span>🍱 Dining & Laddu Prasadam</span>
          </button>
          <button
            onClick={() => setActiveTab('transport')}
            className={`px-4 py-2.5 rounded-xl whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === 'transport'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <span>🚌 Transport & Travel</span>
          </button>
          <button
            onClick={() => setActiveTab('culture')}
            className={`px-4 py-2.5 rounded-xl whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === 'culture'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <span>📜 Etiquette & Budget</span>
          </button>
          <button
            onClick={() => setActiveTab('emergency')}
            className={`px-4 py-2.5 rounded-xl whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === 'emergency'
                ? 'bg-red-500 text-white font-bold shadow-md'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <ShieldAlert className="w-4 h-4 text-red-400" />
            <span>Emergency Contacts</span>
          </button>
        </div>

        {/* TAB 1: ATTRACTIONS & TEMPLES */}
        {activeTab === 'attractions' && (
          <div className="py-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sampleAttractions.map((att) => (
                <div key={att.id} className="glass-card rounded-2xl overflow-hidden border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-all">
                  <div>
                    <div className="relative h-48">
                      <img src={att.image} alt={att.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 bg-slate-900/90 text-amber-300 text-[11px] font-bold px-2.5 py-1 rounded-full border border-slate-700">
                        {att.category}
                      </span>
                      <div className="absolute top-3 right-3 bg-slate-900/90 text-amber-400 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 border border-slate-700">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{att.rating}</span>
                      </div>
                    </div>

                    <div className="p-4 space-y-2">
                      <h3 className="font-display font-bold text-lg text-slate-100">{att.name}</h3>
                      <p className="text-xs text-slate-300 line-clamp-2">{att.description}</p>

                      <div className="pt-2 text-xs space-y-1.5 text-slate-400 border-t border-slate-800/80">
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-sky-400" /> {att.timings}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1"><DollarSign className="w-3.5 h-3.5 text-emerald-400" /> {att.entryFee}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-amber-400" /> {att.distanceFromCenter}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 pt-0 flex items-center gap-2">
                    <a
                      href={att.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold py-2 rounded-xl text-center flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>{t('getDirections')}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: HOTELS & CHOULTRIES */}
        {activeTab === 'hotels' && (
          <div className="py-6 space-y-6">
            {/* Filter Bar */}
            <div className="flex items-center justify-between gap-4 bg-slate-900 p-3 rounded-xl border border-slate-800">
              <span className="text-xs font-bold text-slate-400">Filter Accommodations:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setHotelFilter('all')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${hotelFilter === 'all' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}
                >
                  All
                </button>
                <button
                  onClick={() => setHotelFilter('verified')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${hotelFilter === 'verified' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}
                >
                  Verified Only
                </button>
                <button
                  onClick={() => setHotelFilter('budget')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${hotelFilter === 'budget' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}
                >
                  Budget & TTD Choultries
                </button>
                <button
                  onClick={() => setHotelFilter('luxury')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${hotelFilter === 'luxury' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}
                >
                  4★ & 5★ Hotels
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredHotels.map((hotel) => (
                <div key={hotel.id} className="glass-card rounded-2xl overflow-hidden border border-slate-800 p-4 flex flex-col sm:flex-row gap-4">
                  <img src={hotel.image} alt={hotel.name} className="w-full sm:w-40 h-40 object-cover rounded-xl shrink-0" />
                  <div className="flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-amber-400">{hotel.category}</span>
                        {hotel.verified && (
                          <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> Verified Info
                          </span>
                        )}
                      </div>
                      <h3 className="font-display font-bold text-base text-slate-100 mt-1">{hotel.name}</h3>
                      <p className="text-xs text-slate-400 mt-0.5">{hotel.address}</p>
                      
                      <div className="mt-2 flex flex-wrap gap-1 text-[10px] text-slate-300">
                        {hotel.facilities.map((fac, idx) => (
                          <span key={idx} className="bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                            {fac}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-800 pt-2 text-xs">
                      <div>
                        <span className="text-slate-400 text-[10px] block">Estimated Rate</span>
                        <span className="font-bold text-emerald-400 text-sm">{hotel.priceRange}</span>
                      </div>
                      <a
                        href={`tel:${hotel.phone}`}
                        className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1"
                      >
                        <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
                        <span>{hotel.phone}</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: DINING & LADDU PRASADAM */}
        {activeTab === 'food' && (
          <div className="py-6 space-y-6">
            {/* Special Spotlight: Tirupati Laddu Prasadam */}
            <div className="bg-gradient-to-r from-amber-900/40 via-slate-900 to-emerald-900/40 border border-amber-500/40 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-center gap-6">
              <img
                src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
                alt="Tirupati Laddu"
                className="w-full md:w-56 h-40 object-cover rounded-xl shadow-lg shrink-0"
              />
              <div className="space-y-2">
                <span className="bg-amber-500 text-slate-950 font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Geographical Indication (GI) Tagged
                </span>
                <h3 className="font-display font-bold text-xl text-amber-300">World-Famous Tirupati Srivari Laddu</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Prepared in the sacred temple kitchen (Potu) using pure ghee, cashew nuts, raisins, cardamom, and sugar candy. Over 300,000 laddus are distributed daily to pilgrims.
                </p>
                <div className="flex items-center gap-4 text-xs font-semibold text-amber-200 pt-1">
                  <span>Price: ₹50 per Laddu</span>
                  <span>• Distribution: Tirumala Laddu Complex</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sampleRestaurants.map((rest) => (
                <div key={rest.id} className="glass-card rounded-2xl overflow-hidden border border-slate-800 p-4 flex gap-4">
                  <img src={rest.image} alt={rest.name} className="w-32 h-32 object-cover rounded-xl shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${rest.isVeg ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}`}>
                        {rest.isVeg ? '🌱 Pure Vegetarian' : '🍗 Veg & Non-Veg'}
                      </span>
                      <span className="text-xs font-bold text-amber-400">★ {rest.rating}</span>
                    </div>
                    <h4 className="font-display font-bold text-base text-slate-100">{rest.name}</h4>
                    <p className="text-xs text-slate-400">{rest.cuisine}</p>
                    <p className="text-[11px] text-amber-200 font-medium">Popular: {rest.popularDishes.join(', ')}</p>
                    <div className="flex items-center justify-between text-xs text-slate-400 pt-1 border-t border-slate-800">
                      <span>{rest.priceRange}</span>
                      <span>{rest.openingHours}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: TRANSPORT & TRAVEL */}
        {activeTab === 'transport' && (
          <div className="py-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
                  ✈️
                </div>
                <h3 className="font-bold text-base text-slate-100">Tirupati Airport (TIR)</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{dest.transportation.airport}</p>
                <span className="text-[11px] text-amber-400 font-semibold block">Approx Taxi Fare: ₹500 - ₹800</span>
              </div>

              <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                  🚆
                </div>
                <h3 className="font-bold text-base text-slate-100">Railway Connectivity</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{dest.transportation.railway}</p>
                <span className="text-[11px] text-amber-400 font-semibold block">Major Trains from MAS, SBC, HYB</span>
              </div>

              <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                  🚌
                </div>
                <h3 className="font-bold text-base text-slate-100">APSRTC & TTD Free Buses</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{dest.transportation.bus}</p>
                <span className="text-[11px] text-amber-400 font-semibold block">Ghat Road Electric Buses available 24/7</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: ETIQUETTE & BUDGET CALCULATOR */}
        {activeTab === 'culture' && (
          <div className="py-6 space-y-8">
            {/* Cultural Etiquette */}
            <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
              <h3 className="font-display font-bold text-lg text-amber-300">📜 Tirumala Temple Etiquette & Dress Code</h3>
              <ul className="space-y-2 text-xs text-slate-300">
                {dest.cultureAndTraditions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Travel Expense Estimator */}
            <div className="glass-card p-6 rounded-2xl border border-amber-500/30 bg-slate-900/90 space-y-4">
              <h3 className="font-display font-bold text-lg text-slate-100 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-emerald-400" />
                <span>Estimated Travel Expense Calculator</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-400 block mb-1">Number of Days in Tirupati:</label>
                    <input
                      type="range"
                      min="1"
                      max="7"
                      value={calcDays}
                      onChange={(e) => setCalcDays(parseInt(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-slate-300 mt-1">
                      <span>1 Day</span>
                      <span className="font-bold text-amber-400">{calcDays} Days</span>
                      <span>7 Days</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-400 block mb-1">Travel Style:</label>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <button
                        onClick={() => setCalcStyle('budget')}
                        className={`p-2 rounded-lg border text-center font-bold ${calcStyle === 'budget' ? 'bg-amber-500 text-slate-950 border-amber-500' : 'bg-slate-800 text-slate-300 border-slate-700'}`}
                      >
                        Budget
                      </button>
                      <button
                        onClick={() => setCalcStyle('midRange')}
                        className={`p-2 rounded-lg border text-center font-bold ${calcStyle === 'midRange' ? 'bg-amber-500 text-slate-950 border-amber-500' : 'bg-slate-800 text-slate-300 border-slate-700'}`}
                      >
                        Standard
                      </button>
                      <button
                        onClick={() => setCalcStyle('luxury')}
                        className={`p-2 rounded-lg border text-center font-bold ${calcStyle === 'luxury' ? 'bg-amber-500 text-slate-950 border-amber-500' : 'bg-slate-800 text-slate-300 border-slate-700'}`}
                      >
                        Luxury
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <span className="text-xs text-slate-400 uppercase font-semibold">Total Estimated Cost</span>
                    <div className="text-3xl font-extrabold text-emerald-400 mt-1">
                      ₹{getEstimatedTotal().toLocaleString('en-IN')}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-2">
                      Includes accommodation, local transport, food, and temple prasadam for {calcDays} days.
                    </p>
                  </div>

                  <button 
                    onClick={onOpenPlanner}
                    className="mt-4 w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2 rounded-lg text-xs"
                  >
                    Build Custom Itinerary with this Budget
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: EMERGENCY HELPLINES */}
        {activeTab === 'emergency' && (
          <div className="py-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sampleEmergencyContacts.map((em) => (
                <div key={em.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <h4 className="font-bold text-sm text-slate-100">{em.name}</h4>
                    <p className="text-xs text-slate-400">{em.description}</p>
                    <a
                      href={`tel:${em.phone}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-red-400 hover:underline pt-1"
                    >
                      <span>Direct Call: {em.phone}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
