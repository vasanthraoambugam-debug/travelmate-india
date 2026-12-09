import React from 'react';
import { sampleEmergencyContacts } from '../data/mockData';
import { ShieldAlert, PhoneCall, Hospital, Shield, HelpCircle, MapPin, ExternalLink } from 'lucide-react';

export const EmergencySection = () => {
  return (
    <div id="emergency" className="bg-slate-950 py-12 px-4 border-t border-slate-800">
      <div className="container mx-auto max-w-6xl space-y-8">
        {/* Title */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-red-400 uppercase tracking-widest bg-red-500/10 border border-red-500/30 px-3 py-1 rounded-full">
            <ShieldAlert className="w-3.5 h-3.5 animate-pulse text-red-400" />
            <span>24/7 Safety & Emergency Response Hub</span>
          </div>
          <h2 className="font-display font-extrabold text-2xl md:text-3xl text-slate-100">
            Tirupati Verified Emergency Helplines & Hospitals
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Direct 1-tap contact details for government hospitals, tourist police, and pilgrim help centers.
          </p>
        </div>

        {/* Toll Free Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-red-900/40 to-slate-900 border border-red-500/40 p-4 rounded-2xl text-center space-y-2">
            <Shield className="w-8 h-8 text-red-400 mx-auto" />
            <h3 className="font-bold text-base text-slate-100">National Emergency</h3>
            <p className="text-xs text-slate-300">Single toll-free line for Police, Fire & Medical</p>
            <a href="tel:112" className="inline-block bg-red-500 text-white font-extrabold text-lg px-6 py-2 rounded-xl shadow-lg hover:bg-red-600 transition-all">
              📞 Call 112
            </a>
          </div>

          <div className="bg-gradient-to-br from-amber-900/40 to-slate-900 border border-amber-500/40 p-4 rounded-2xl text-center space-y-2">
            <HelpCircle className="w-8 h-8 text-amber-400 mx-auto" />
            <h3 className="font-bold text-base text-slate-100">Tourist Assistance</h3>
            <p className="text-xs text-slate-300">Ministry of Tourism 24x7 Multi-Lingual Help</p>
            <a href="tel:1363" className="inline-block bg-amber-500 text-slate-950 font-extrabold text-lg px-6 py-2 rounded-xl shadow-lg hover:bg-amber-600 transition-all">
              📞 Call 1363
            </a>
          </div>

          <div className="bg-gradient-to-br from-emerald-900/40 to-slate-900 border border-emerald-500/40 p-4 rounded-2xl text-center space-y-2">
            <Hospital className="w-8 h-8 text-emerald-400 mx-auto" />
            <h3 className="font-bold text-base text-slate-100">Free Medical Ambulance</h3>
            <p className="text-xs text-slate-300">24/7 Emergency Medical Response Unit</p>
            <a href="tel:108" className="inline-block bg-emerald-500 text-slate-950 font-extrabold text-lg px-6 py-2 rounded-xl shadow-lg hover:bg-emerald-600 transition-all">
              🚑 Call 108
            </a>
          </div>
        </div>

        {/* Detailed Verified Contacts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleEmergencyContacts.map((contact) => (
            <div key={contact.id} className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{contact.category}</span>
                <h4 className="font-bold text-base text-slate-100 mt-1">{contact.name}</h4>
                <p className="text-xs text-slate-300 mt-1">{contact.description}</p>
                {contact.address && (
                  <p className="text-[11px] text-slate-400 mt-2 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{contact.address}</span>
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <a
                  href={`tel:${contact.phone}`}
                  className="text-xs font-extrabold text-red-400 hover:underline flex items-center gap-1"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{contact.phone}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
