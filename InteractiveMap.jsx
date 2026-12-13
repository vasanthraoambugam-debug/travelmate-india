import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { sampleAttractions, sampleHotels, sampleRestaurants, sampleEmergencyContacts } from '../data/mockData';
import { MapPin, Navigation, Crosshair, Phone, ExternalLink, Star } from 'lucide-react';

// Fix Leaflet default marker icons in React Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Helper component to center map smoothly
function MapRecenter({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 13, { duration: 1.5 });
    }
  }, [center, map]);
  return null;
}

export const InteractiveMap = () => {
  const [filterCategory, setFilterCategory] = useState('all');
  const [userLocation, setUserLocation] = useState(null);
  const [mapCenter, setMapCenter] = useState([13.6288, 79.4192]); // Default Tirupati
  const [locationStatus, setLocationStatus] = useState('');

  const getUserLocation = () => {
    if (navigator.geolocation) {
      setLocationStatus('Locating user...');
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = [position.coords.latitude, position.coords.longitude];
          setUserLocation(coords);
          setMapCenter(coords);
          setLocationStatus('Located successfully!');
        },
        (error) => {
          setLocationStatus('Location permission denied or unavailable.');
        }
      );
    } else {
      setLocationStatus('Geolocation is not supported by your browser.');
    }
  };

  // Combine items into single map dataset
  const attractionsMarkers = sampleAttractions.map(a => ({
    ...a,
    type: 'attraction',
    lat: a.coordinates.lat,
    lng: a.coordinates.lng
  }));

  const hotelsMarkers = sampleHotels.map(h => ({
    ...h,
    type: 'hotel',
    lat: h.coordinates.lat,
    lng: h.coordinates.lng
  }));

  const restaurantMarkers = sampleRestaurants.map(r => ({
    ...r,
    type: 'restaurant',
    lat: r.coordinates.lat,
    lng: r.coordinates.lng
  }));

  const emergencyMarkers = sampleEmergencyContacts.filter(e => e.coordinates).map(e => ({
    ...e,
    type: 'emergency',
    lat: e.coordinates.lat,
    lng: e.coordinates.lng
  }));

  const allMarkers = [...attractionsMarkers, ...hotelsMarkers, ...restaurantMarkers, ...emergencyMarkers];

  const filteredMarkers = allMarkers.filter(m => {
    if (filterCategory === 'all') return true;
    if (filterCategory === 'attractions') return m.type === 'attraction';
    if (filterCategory === 'hotels') return m.type === 'hotel';
    if (filterCategory === 'restaurants') return m.type === 'restaurant';
    if (filterCategory === 'emergency') return m.type === 'emergency';
    return true;
  });

  return (
    <div className="bg-slate-950 py-8 px-4">
      <div className="container mx-auto max-w-6xl space-y-4">
        {/* Map Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-2xl text-slate-100 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-amber-400" />
              <span>Interactive Tirupati & Nearby Places Map</span>
            </h2>
            <p className="text-xs text-slate-400">
              Discover temples, accommodations, restaurants, and emergency medical centers with live coordinates.
            </p>
          </div>

          {/* Controls Bar */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={getUserLocation}
              className="bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all"
            >
              <Crosshair className="w-4 h-4" />
              <span>Locate My Position</span>
            </button>
          </div>
        </div>

        {locationStatus && (
          <p className="text-xs font-semibold text-emerald-400">{locationStatus}</p>
        )}

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs font-semibold">
          <button
            onClick={() => setFilterCategory('all')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${filterCategory === 'all' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'}`}
          >
            All Places ({allMarkers.length})
          </button>
          <button
            onClick={() => setFilterCategory('attractions')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${filterCategory === 'attractions' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'}`}
          >
            🛕 Temples & Attractions
          </button>
          <button
            onClick={() => setFilterCategory('hotels')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${filterCategory === 'hotels' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'}`}
          >
            🏨 Hotels
          </button>
          <button
            onClick={() => setFilterCategory('restaurants')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${filterCategory === 'restaurants' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'}`}
          >
            🍱 Food & Restaurants
          </button>
          <button
            onClick={() => setFilterCategory('emergency')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${filterCategory === 'emergency' ? 'bg-red-500 text-white font-bold' : 'bg-slate-800 text-slate-300'}`}
          >
            🏥 Hospitals & Police
          </button>
        </div>

        {/* Leaflet Map Box */}
        <div className="h-[500px] w-full rounded-2xl overflow-hidden border border-slate-800 shadow-2xl relative">
          <MapContainer
            center={mapCenter}
            zoom={12}
            scrollWheelZoom={false}
            style={{ height: '100%', width: '100%' }}
          >
            <MapRecenter center={mapCenter} />
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* User Location Marker */}
            {userLocation && (
              <Marker position={userLocation}>
                <Popup>
                  <div className="p-1 text-slate-900">
                    <strong className="text-xs text-emerald-600 block">📍 You are here</strong>
                    <span className="text-[10px] text-slate-600">Current GPS location</span>
                  </div>
                </Popup>
              </Marker>
            )}

            {/* Item Markers */}
            {filteredMarkers.map((m, idx) => (
              <Marker key={idx} position={[m.lat, m.lng]}>
                <Popup>
                  <div className="p-1 max-w-xs space-y-1 text-slate-900">
                    <h4 className="font-bold text-sm text-slate-900 leading-tight">{m.name}</h4>
                    <p className="text-[11px] text-slate-600 line-clamp-2">{m.description || m.address}</p>
                    
                    {m.googleMapsUrl && (
                      <a
                        href={m.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-600 hover:underline pt-1"
                      >
                        <ExternalLink className="w-3 h-3" /> Get Directions in Google Maps
                      </a>
                    )}
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
};
