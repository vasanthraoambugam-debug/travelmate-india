import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Search, MapPin, Sparkles, Sun, Thermometer, ShieldCheck } from 'lucide-react';

export const Hero = ({ onSearch, onSelectDestination }) => {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    } else {
      onSelectDestination('tirupati');
    }
  };

  return (
    <div className="relative overflow-hidden bg-slate-950 py-16 md:py-24 px-4 border-b border-slate-800">
      {/* Background Hero Image with Dark Gradient Mask */}
      <div className="absolute inset-0 z-0 opacity-30 bg-cover bg-center filter saturate-150" 
           style={{ backgroundImage: `url('https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=1600&q=80')` }} />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
      
      {/* Subtle Glow Spheres */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 container mx-auto max-w-4xl text-center space-y-6">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>India Tourism Guide • Tirupati Live Focus</span>
        </div>

        {/* Hero Title & Subtitle */}
        <h1 className="font-display font-black text-3xl md:text-5xl lg:text-6xl text-slate-100 tracking-tight leading-tight">
          {t('heroTitle').split('Confidence')[0]}
          <span className="bg-gradient-to-r from-amber-400 via-amber-200 to-emerald-400 bg-clip-text text-transparent">
            Confidence & Ease
          </span>
        </h1>
        <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
          {t('heroSubtitle')}
        </p>

        {/* Prominent Search Box */}
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
          <div className="glass-panel p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row items-center gap-2 border border-slate-700/80">
            <div className="flex items-center gap-3 px-3 py-2 flex-1 w-full">
              <MapPin className="w-5 h-5 text-amber-400 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('searchPlaceholder')}
                className="w-full bg-transparent text-slate-100 placeholder-slate-400 text-sm md:text-base focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full md:w-auto bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold px-6 py-3 rounded-xl transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 text-sm whitespace-nowrap active:scale-95"
            >
              <Search className="w-4 h-4" />
              <span>Explore Destination</span>
            </button>
          </div>
        </form>

        {/* Quick Filter Tags */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs">
          <span className="text-slate-400 font-medium">Quick Explore:</span>
          <button 
            onClick={() => onSelectDestination('tirupati')}
            className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 px-3 py-1 rounded-full font-medium transition-all"
          >
            🛕 Tirupati Temples
          </button>
          <button 
            onClick={() => onSelectDestination('visakhapatnam')}
            className="bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/40 px-3 py-1 rounded-full font-medium transition-all"
          >
            🌊 Vizag Beaches
          </button>
          <button 
            onClick={() => onSelectDestination('hyderabad')}
            className="bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 px-3 py-1 rounded-full font-medium transition-all"
          >
            🏰 Hyderabad Forts
          </button>
        </div>

        {/* Live Weather & Status Bar */}
        <div className="pt-4 flex items-center justify-center gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
            <Sun className="w-4 h-4 text-amber-400" />
            <span>Tirupati Weather: <strong className="text-slate-200">28°C Pleasant</strong></span>
          </div>
          <div className="hidden sm:flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Verified Helplines & Guides Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};
