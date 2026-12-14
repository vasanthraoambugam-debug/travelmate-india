import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { sampleDestinations } from '../data/mockData';
import { MapPin, Star, ArrowRight, Sparkles } from 'lucide-react';

export const PopularDestinations = ({ onSelectDestination }) => {
  const { t } = useLanguage();

  return (
    <section className="py-12 bg-slate-900 border-b border-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 uppercase tracking-widest mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Explore India</span>
            </div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-slate-100">
              {t('popularDestinationsTitle')}
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              {t('popularDestinationsSub')}
            </p>
          </div>
        </div>

        {/* Grid of Destination Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sampleDestinations.map((dest) => (
            <div
              key={dest.id}
              onClick={() => onSelectDestination(dest.id)}
              className={`group relative rounded-2xl overflow-hidden glass-card cursor-pointer border transition-all duration-300 hover:-translate-y-1.5 shadow-xl ${
                dest.id === 'tirupati' 
                  ? 'border-amber-500/50 ring-2 ring-amber-500/20 col-span-1 sm:col-span-2 lg:col-span-2' 
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Image with Gradient Overlay */}
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  {dest.id === 'tirupati' && (
                    <span className="bg-amber-500 text-slate-950 font-extrabold text-[11px] px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-md">
                      <Sparkles className="w-3 h-3" /> Live Featured Hub
                    </span>
                  )}
                  <span className="bg-slate-900/80 text-slate-200 backdrop-blur-md text-xs font-semibold px-2.5 py-1 rounded-full border border-slate-700">
                    {dest.state}
                  </span>
                </div>

                <div className="absolute top-3 right-3 bg-slate-900/90 text-amber-400 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 border border-slate-700">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{dest.rating || '4.8'}</span>
                </div>

                {/* Card Content */}
                <div className="absolute bottom-4 left-4 right-4 text-slate-100">
                  <h3 className="font-display font-bold text-xl md:text-2xl text-slate-100 group-hover:text-amber-300 transition-colors flex items-center justify-between">
                    <span>{dest.name}</span>
                    <ArrowRight className="w-5 h-5 text-amber-400 group-hover:translate-x-1 transition-transform" />
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                    {dest.tagline}
                  </p>

                  {dest.id === 'tirupati' && (
                    <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-amber-200">
                      <span className="bg-slate-900/90 px-2 py-1 rounded border border-amber-500/30">🛕 Venkateswara Temple</span>
                      <span className="bg-slate-900/90 px-2 py-1 rounded border border-amber-500/30">🏨 Verified Hotels</span>
                      <span className="bg-slate-900/90 px-2 py-1 rounded border border-amber-500/30">🍱 Tirupati Laddu Guide</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
