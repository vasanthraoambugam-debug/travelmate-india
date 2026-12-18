import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { sampleAttractions, sampleHotels, sampleRestaurants } from '../data/mockData';
import { Calendar, CheckCircle, Clock, DollarSign, Download, MapPin, Sparkles, UserCheck, Plus, Trash2 } from 'lucide-react';

export const TravelPlanner = () => {
  const { saveItinerary } = useAuth();
  
  // Step State
  const [step, setStep] = useState(1);
  const [destination, setDestination] = useState('Tirupati');
  const [durationDays, setDurationDays] = useState(2);
  const [travelersCount, setTravelersCount] = useState(2);
  const [travelType, setTravelType] = useState('Pilgrimage & Heritage');
  const [selectedAttractions, setSelectedAttractions] = useState(['att-1', 'att-2', 'att-3']);
  const [isSaved, setIsSaved] = useState(false);

  const toggleAttraction = (id) => {
    setSelectedAttractions(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Generate Schedule based on selected attractions and days
  const chosenAttractionObjects = sampleAttractions.filter(a => selectedAttractions.includes(a.id));

  const generateItinerary = () => {
    const itineraryDays = [];
    const itemsPerDay = Math.ceil(chosenAttractionObjects.length / durationDays) || 1;

    for (let day = 1; day <= durationDays; day++) {
      const startIndex = (day - 1) * itemsPerDay;
      const daySpots = chosenAttractionObjects.slice(startIndex, startIndex + itemsPerDay);

      itineraryDays.push({
        dayNumber: day,
        morning: daySpots[0] || sampleAttractions[0],
        afternoon: daySpots[1] || sampleAttractions[1] || sampleAttractions[0],
        evening: sampleRestaurants[(day - 1) % sampleRestaurants.length] || sampleRestaurants[0],
      });
    }

    return itineraryDays;
  };

  const itinerarySchedule = generateItinerary();
  const estimatedCost = durationDays * travelersCount * 1500;

  const handleSave = () => {
    saveItinerary({
      id: 'itin-' + Date.now(),
      destination,
      durationDays,
      travelersCount,
      travelType,
      schedule: itinerarySchedule,
      createdAt: new Date().toLocaleDateString()
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="bg-slate-950 py-12 px-4 min-h-screen text-slate-100">
      <div className="container mx-auto max-w-4xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI-Assisted Travel Planner</span>
          </div>
          <h1 className="font-display font-black text-3xl md:text-4xl text-slate-100">
            Create Your Custom Tirupati Trip Itinerary
          </h1>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Design a day-by-day plan tailored to your duration, family size, and temple priorities.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 max-w-md mx-auto text-xs font-bold">
          <button onClick={() => setStep(1)} className={`flex items-center gap-2 ${step >= 1 ? 'text-amber-400' : 'text-slate-600'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 1 ? 'bg-amber-500 text-slate-950 font-extrabold' : 'bg-slate-800 text-slate-400'}`}>1</span>
            <span>Trip Details</span>
          </button>
          <div className="h-0.5 w-12 bg-slate-800" />
          <button onClick={() => setStep(2)} className={`flex items-center gap-2 ${step >= 2 ? 'text-amber-400' : 'text-slate-600'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 2 ? 'bg-amber-500 text-slate-950 font-extrabold' : 'bg-slate-800 text-slate-400'}`}>2</span>
            <span>Select Spots</span>
          </button>
          <div className="h-0.5 w-12 bg-slate-800" />
          <button onClick={() => setStep(3)} className={`flex items-center gap-2 ${step >= 3 ? 'text-amber-400' : 'text-slate-600'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 3 ? 'bg-amber-500 text-slate-950 font-extrabold' : 'bg-slate-800 text-slate-400'}`}>3</span>
            <span>View Schedule</span>
          </button>
        </div>

        {/* STEP 1: TRIP DETAILS */}
        {step === 1 && (
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-6 max-w-2xl mx-auto">
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Destination City</label>
                <input
                  type="text"
                  value={destination}
                  disabled
                  className="w-full bg-slate-900 border border-slate-700 text-slate-200 px-4 py-2.5 rounded-xl font-bold text-sm opacity-80 cursor-not-allowed"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Trip Duration (Days)</label>
                  <select
                    value={durationDays}
                    onChange={(e) => setDurationDays(parseInt(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 text-slate-200 px-4 py-2.5 rounded-xl text-sm font-semibold focus:outline-none focus:border-amber-500"
                  >
                    <option value={1}>1 Day Express Trip</option>
                    <option value={2}>2 Days Classic Tirupati & Tirumala</option>
                    <option value={3}>3 Days Full Pilgrimage & Waterfalls</option>
                    <option value={4}>4 Days Extended Heritage Excursion</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Number of Travelers</label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={travelersCount}
                    onChange={(e) => setTravelersCount(parseInt(e.target.value) || 1)}
                    className="w-full bg-slate-900 border border-slate-700 text-slate-200 px-4 py-2.5 rounded-xl text-sm font-semibold focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Travel Style / Priority</label>
                <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                  {['Pilgrimage & Heritage', 'Family & Leisure', 'Nature & Adventure', 'Budget Travel'].map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setTravelType(type)}
                      className={`p-3 rounded-xl border text-left transition-all ${travelType === type ? 'bg-amber-500 text-slate-950 border-amber-500' : 'bg-slate-900 text-slate-300 border-slate-800'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 text-slate-950 font-extrabold py-3 rounded-xl text-sm transition-all"
            >
              Next: Select Attractions & Temples →
            </button>
          </div>
        )}

        {/* STEP 2: SELECT ATTRACTIONS */}
        {step === 2 && (
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-6 max-w-3xl mx-auto">
            <h3 className="font-display font-bold text-lg text-slate-100">
              Select Places to Include in Your Tirupati Itinerary:
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {sampleAttractions.map((att) => {
                const isSelected = selectedAttractions.includes(att.id);
                return (
                  <div
                    key={att.id}
                    onClick={() => toggleAttraction(att.id)}
                    className={`p-3 rounded-xl border cursor-pointer flex items-center gap-3 transition-all ${
                      isSelected ? 'bg-amber-500/20 border-amber-500 text-amber-200' : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded flex items-center justify-center border text-xs ${isSelected ? 'bg-amber-500 text-slate-950 border-amber-500 font-bold' : 'border-slate-700'}`}>
                      {isSelected && '✓'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-100 truncate">{att.name}</p>
                      <p className="text-[10px] text-slate-400">{att.category} • {att.estimatedDuration}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setStep(1)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold px-4 py-3 rounded-xl text-xs"
              >
                ← Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 text-slate-950 font-extrabold py-3 rounded-xl text-sm transition-all"
              >
                Generate Daily Itinerary Timeline →
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: VIEW GENERATED ITINERARY */}
        {step === 3 && (
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800">
              <div>
                <span className="text-xs text-amber-400 font-bold uppercase tracking-wider block">Generated Trip Plan</span>
                <h3 className="font-display font-extrabold text-xl text-slate-100">
                  {durationDays}-Day Tirupati & Tirumala Tour Plan ({travelersCount} Travelers)
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleSave}
                  className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-md"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>{isSaved ? 'Itinerary Saved!' : 'Save Plan'}</span>
                </button>
              </div>
            </div>

            {/* Expense Estimate Summary Card */}
            <div className="bg-slate-900/80 p-4 rounded-xl border border-emerald-500/30 flex items-center justify-between text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-emerald-400" />
                <span>Estimated Total Trip Budget: <strong className="text-emerald-400 text-sm">₹{estimatedCost.toLocaleString('en-IN')}</strong></span>
              </div>
              <span className="text-[11px] text-slate-400">(Includes food, local transit & stay)</span>
            </div>

            {/* Daily Timeline */}
            <div className="space-y-6">
              {itinerarySchedule.map((day) => (
                <div key={day.dayNumber} className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <h4 className="font-display font-bold text-lg text-amber-400 flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      <span>Day {day.dayNumber}: Tirupati & Tirumala Exploration</span>
                    </h4>
                  </div>

                  <div className="space-y-3">
                    {/* Morning */}
                    <div className="flex items-start gap-4 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                      <span className="bg-amber-500/20 text-amber-300 text-[10px] font-extrabold px-2 py-1 rounded uppercase tracking-wider shrink-0 mt-0.5">
                        Morning (06:00 AM - 12:00 PM)
                      </span>
                      <div className="flex-1">
                        <h5 className="font-bold text-sm text-slate-100">{day.morning.name}</h5>
                        <p className="text-xs text-slate-400 mt-0.5">{day.morning.description}</p>
                      </div>
                    </div>

                    {/* Afternoon */}
                    <div className="flex items-start gap-4 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                      <span className="bg-sky-500/20 text-sky-300 text-[10px] font-extrabold px-2 py-1 rounded uppercase tracking-wider shrink-0 mt-0.5">
                        Afternoon (01:00 PM - 05:00 PM)
                      </span>
                      <div className="flex-1">
                        <h5 className="font-bold text-sm text-slate-100">{day.afternoon.name}</h5>
                        <p className="text-xs text-slate-400 mt-0.5">{day.afternoon.description}</p>
                      </div>
                    </div>

                    {/* Evening Dining */}
                    <div className="flex items-start gap-4 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                      <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold px-2 py-1 rounded uppercase tracking-wider shrink-0 mt-0.5">
                        Evening & Food (06:00 PM - 09:30 PM)
                      </span>
                      <div className="flex-1">
                        <h5 className="font-bold text-sm text-slate-100">Dinner at {day.evening.name}</h5>
                        <p className="text-xs text-slate-400 mt-0.5">Enjoy {day.evening.cuisine} • Popular: {day.evening.popularDishes.join(', ')}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setStep(1)}
              className="text-xs text-amber-400 hover:underline block mx-auto font-bold"
            >
              🔄 Modify Plan Parameters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
