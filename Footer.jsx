import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Compass, PhoneCall, ShieldAlert, Heart } from 'lucide-react';

export const Footer = ({ onSelectDestination, setActiveTab }) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs py-12 px-4">
      <div className="container mx-auto max-w-6xl space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-amber-400" />
              <span className="font-display font-extrabold text-base text-slate-100">TravelMate India</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Smart travel and tourism platform designed to help international and domestic tourists explore India easily. Focus on Tirupati, AP.
            </p>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Full-Stack Portfolio Project</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px]">Platform Features</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li>
                <button onClick={() => { onSelectDestination('tirupati'); setActiveTab('destination'); }} className="hover:text-amber-400 transition-colors">
                  🛕 Tirupati Destination Hub
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('planner')} className="hover:text-amber-400 transition-colors">
                  🗓️ AI Travel Itinerary Planner
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('nearby')} className="hover:text-amber-400 transition-colors">
                  🗺️ Interactive OpenStreetMap & GPS
                </button>
              </li>
              <li>
                <a href="#emergency" className="hover:text-amber-400 transition-colors">
                  🆘 24/7 Verified Emergency Center
                </a>
              </li>
            </ul>
          </div>

          {/* Popular Destinations */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px]">Top Tourist Cities</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li><button onClick={() => onSelectDestination('tirupati')} className="hover:text-amber-400">Tirupati (Andhra Pradesh)</button></li>
              <li><button onClick={() => onSelectDestination('visakhapatnam')} className="hover:text-amber-400">Visakhapatnam (Vizag)</button></li>
              <li><button onClick={() => onSelectDestination('hyderabad')} className="hover:text-amber-400">Hyderabad (Telangana)</button></li>
              <li><button onClick={() => onSelectDestination('bengaluru')} className="hover:text-amber-400">Bengaluru (Karnataka)</button></li>
              <li><button onClick={() => onSelectDestination('goa')} className="hover:text-amber-400">Goa Beaches</button></li>
            </ul>
          </div>

          {/* Emergency Helplines Col */}
          <div className="space-y-3 bg-slate-900/90 p-4 rounded-xl border border-slate-800">
            <h4 className="font-bold text-red-400 uppercase tracking-wider text-[11px] flex items-center gap-1">
              <PhoneCall className="w-3.5 h-3.5" /> Emergency Hotlines
            </h4>
            <div className="space-y-1 font-mono text-slate-200 text-xs">
              <p>National Emergency: <strong className="text-red-400">112</strong></p>
              <p>Ambulance Service: <strong className="text-emerald-400">108</strong></p>
              <p>Tourist Helpline: <strong className="text-amber-400">1363</strong></p>
              <p>Ruia Hospital: <span className="text-slate-300">+91 877 2286100</span></p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2026 TravelMate India. Designed & Built for Indian Tourism & International Visitors.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Built with</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            <span>using React, Node.js & Leaflet</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
