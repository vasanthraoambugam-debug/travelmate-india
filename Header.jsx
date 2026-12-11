import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { sampleDestinations, sampleAttractions } from '../data/mockData';
import { 
  Compass, 
  Search, 
  Globe2, 
  ShieldAlert, 
  User, 
  LogOut, 
  Menu, 
  X, 
  MapPin, 
  Sparkles,
  PhoneCall
} from 'lucide-react';

export const Header = ({ onSelectDestination, onOpenAuthModal, activeTab, setActiveTab }) => {
  const { lang, changeLanguage, t } = useLanguage();
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Search filtering across cities and attractions
  const matchingDestinations = sampleDestinations.filter(d =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.state.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const matchingAttractions = sampleAttractions.filter(a =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectSearchResult = (destId) => {
    onSelectDestination(destId);
    setSearchQuery('');
    setShowSuggestions(false);
    setActiveTab('destination');
  };

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-700/50 shadow-2xl backdrop-blur-md">
      {/* Top Announcement & Emergency Bar */}
      <div className="bg-gradient-to-r from-amber-600 via-emerald-700 to-sky-700 text-xs py-1.5 px-4 text-white font-medium flex items-center justify-between shadow-inner">
        <div className="flex items-center gap-2 container mx-auto">
          <span className="bg-white/20 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-full tracking-wider animate-pulse">
            Live Focus
          </span>
          <span className="truncate">
            🛕 {t('sampleDataNotice')} – Explore sacred temples, accommodations, & transport guides.
          </span>
        </div>
        <div className="hidden md:flex items-center gap-4 text-[11px] whitespace-nowrap">
          <a href="#emergency" className="flex items-center gap-1 hover:underline font-bold text-amber-200">
            <PhoneCall className="w-3 h-3 text-red-300 animate-bounce" />
            Toll-Free Helpline: 1363 / 112
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-emerald-500 to-sky-500 p-0.5 shadow-lg group-hover:scale-105 transition-all duration-300">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Compass className="w-6 h-6 text-amber-400 group-hover:rotate-45 transition-transform duration-500" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="font-display font-extrabold text-xl bg-gradient-to-r from-amber-400 via-amber-200 to-emerald-400 bg-clip-text text-transparent">
                TravelMate
              </span>
              <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.5 rounded-md font-semibold tracking-wider">
                INDIA
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium tracking-tight">Smart Tourism & Heritage Platform</p>
          </div>
        </div>

        {/* Global Search Bar with Autocomplete */}
        <div className="relative flex-1 max-w-md hidden md:block">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder={t('searchPlaceholder')}
              className="w-full bg-slate-800/80 text-slate-100 placeholder-slate-400 text-sm pl-10 pr-4 py-2 rounded-xl border border-slate-700 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all shadow-inner"
            />
          </div>

          {/* Autocomplete Suggestions Dropdown */}
          {showSuggestions && searchQuery.trim() !== '' && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 max-h-80 overflow-y-auto divide-y divide-slate-800">
              {matchingDestinations.length > 0 && (
                <div className="p-2">
                  <p className="text-[11px] font-bold uppercase text-slate-400 px-3 py-1">Popular Cities</p>
                  {matchingDestinations.map(d => (
                    <div
                      key={d.id}
                      onClick={() => handleSelectSearchResult(d.id)}
                      className="flex items-center gap-3 px-3 py-2 hover:bg-slate-800 rounded-lg cursor-pointer transition-colors"
                    >
                      <MapPin className="w-4 h-4 text-amber-400" />
                      <div>
                        <p className="text-sm font-semibold text-slate-100">{d.name}</p>
                        <p className="text-xs text-slate-400">{d.state}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {matchingAttractions.length > 0 && (
                <div className="p-2">
                  <p className="text-[11px] font-bold uppercase text-slate-400 px-3 py-1">Attractions & Temples</p>
                  {matchingAttractions.map(a => (
                    <div
                      key={a.id}
                      onClick={() => handleSelectSearchResult(a.destinationId)}
                      className="flex items-center gap-3 px-3 py-2 hover:bg-slate-800 rounded-lg cursor-pointer transition-colors"
                    >
                      <Sparkles className="w-4 h-4 text-emerald-400" />
                      <div>
                        <p className="text-sm font-semibold text-slate-100">{a.name}</p>
                        <p className="text-xs text-slate-400">{a.category} • Tirupati</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {matchingDestinations.length === 0 && matchingAttractions.length === 0 && (
                <div className="p-4 text-center text-slate-400 text-sm">
                  No places found matching "{searchQuery}"
                </div>
              )}
            </div>
          )}
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${activeTab === 'home' ? 'bg-amber-500/10 text-amber-400 font-semibold' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
          >
            {t('navHome')}
          </button>
          <button
            onClick={() => {
              onSelectDestination('tirupati');
              setActiveTab('destination');
            }}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${activeTab === 'destination' ? 'bg-amber-500/10 text-amber-400 font-semibold' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
          >
            <span>Tirupati Hub</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          </button>
          <button
            onClick={() => setActiveTab('planner')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${activeTab === 'planner' ? 'bg-amber-500/10 text-amber-400 font-semibold' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
          >
            {t('navPlanner')}
          </button>
          <button
            onClick={() => setActiveTab('nearby')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${activeTab === 'nearby' ? 'bg-amber-500/10 text-amber-400 font-semibold' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
          >
            {t('navNearby')}
          </button>
        </nav>

        {/* Right Tools: Language Selector & Auth */}
        <div className="flex items-center gap-3">
          {/* Language Selector Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-xl border border-slate-700 text-xs font-semibold transition-all">
              <Globe2 className="w-3.5 h-3.5 text-sky-400" />
              <span>{lang.toUpperCase()}</span>
            </button>

            <div className="absolute right-0 top-full mt-1 hidden group-hover:block bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-1 z-50 w-36 divide-y divide-slate-800">
              <button
                onClick={() => changeLanguage('en')}
                className={`w-full text-left px-3 py-2 text-xs hover:bg-slate-800 flex items-center justify-between ${lang === 'en' ? 'text-amber-400 font-bold' : 'text-slate-300'}`}
              >
                <span>English</span>
                <span>🇬🇧</span>
              </button>
              <button
                onClick={() => changeLanguage('hi')}
                className={`w-full text-left px-3 py-2 text-xs hover:bg-slate-800 flex items-center justify-between ${lang === 'hi' ? 'text-amber-400 font-bold' : 'text-slate-300'}`}
              >
                <span>हिंदी (Hindi)</span>
                <span>🇮🇳</span>
              </button>
              <button
                onClick={() => changeLanguage('te')}
                className={`w-full text-left px-3 py-2 text-xs hover:bg-slate-800 flex items-center justify-between ${lang === 'te' ? 'text-amber-400 font-bold' : 'text-slate-300'}`}
              >
                <span>తెలుగు (Telugu)</span>
                <span>🇮🇳</span>
              </button>
            </div>
          </div>

          {/* User Profile / Login */}
          {user ? (
            <div className="flex items-center gap-2 bg-slate-800/90 border border-slate-700 px-3 py-1.5 rounded-xl">
              <User className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-semibold text-slate-200 max-w-[100px] truncate">{user.name}</span>
              <button 
                onClick={logout}
                title="Log out"
                className="text-slate-400 hover:text-red-400 ml-1 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuthModal}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-md shadow-amber-500/20 active:scale-95"
            >
              {t('navLogin')}
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-t border-slate-800 px-4 py-4 space-y-3 animate-in slide-in-from-top duration-200">
          <div className="relative mb-3">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Tirupati, temples, hotels..."
              className="w-full bg-slate-800 text-slate-100 placeholder-slate-400 text-sm pl-9 pr-4 py-2 rounded-xl border border-slate-700"
            />
          </div>

          <div className="flex flex-col gap-2 font-medium text-sm">
            <button
              onClick={() => { setActiveTab('home'); setIsMobileMenuOpen(false); }}
              className="text-left px-3 py-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 text-slate-200"
            >
              {t('navHome')}
            </button>
            <button
              onClick={() => { onSelectDestination('tirupati'); setActiveTab('destination'); setIsMobileMenuOpen(false); }}
              className="text-left px-3 py-2 rounded-lg bg-amber-500/20 text-amber-300 font-bold flex items-center justify-between"
            >
              <span>🛕 Tirupati Destination Hub</span>
              <span className="text-xs bg-amber-500 text-slate-950 px-2 py-0.5 rounded font-extrabold">Active</span>
            </button>
            <button
              onClick={() => { setActiveTab('planner'); setIsMobileMenuOpen(false); }}
              className="text-left px-3 py-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 text-slate-200"
            >
              {t('navPlanner')}
            </button>
            <button
              onClick={() => { setActiveTab('nearby'); setIsMobileMenuOpen(false); }}
              className="text-left px-3 py-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 text-slate-200"
            >
              {t('navNearby')}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
