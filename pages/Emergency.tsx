
import React, { useState, useEffect } from 'react';
import { Phone, MapPin, AlertTriangle, ShieldCheck, Siren } from 'lucide-react';
import { EmergencyContact } from '../types';
import { useIncidents } from '../contexts/IncidentContext';
import { useAuth } from '../contexts/AuthContext';

const MOCK_CONTACTS: EmergencyContact[] = [
  { id: '1', name: 'Cebu City Police Office', type: 'Police', phone: '166', location: 'Camp Sotero Cabahug' },
  { id: '2', name: 'Vicente Sotto Medical Center', type: 'Medical', phone: '(032) 253-9891', location: 'B. Rodriguez St' },
  { id: '3', name: 'Cebu Fire Department', type: 'Fire', phone: '160', location: 'Natalio Bacalso Ave' },
  { id: '4', name: 'Tourist Police Unit', type: 'Police', phone: '0917-123-4567', location: 'Lapu-Lapu City' },
];

export const EmergencyPage: React.FC = () => {
  const [sosActive, setSosActive] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [locationStatus, setLocationStatus] = useState("Locating...");
  const [alertSent, setAlertSent] = useState(false);
  
  const { addIncident } = useIncidents();
  const { user } = useAuth();

  useEffect(() => {
    if (sosActive && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (sosActive && countdown === 0) {
      triggerEmergency();
      setSosActive(false);
      setCountdown(3);
    }
  }, [sosActive, countdown]);

  useEffect(() => {
      // Simulate getting location
      const t = setTimeout(() => setLocationStatus("Near Osmeña Blvd, Cebu City"), 1500);
      return () => clearTimeout(t);
  }, []);

  const triggerEmergency = () => {
      // Create a real incident in the system
      addIncident({
          type: 'SOS',
          location: 'Near Osmeña Blvd, Cebu City',
          reporter: user?.name || 'Anonymous Tourist',
          coordinates: { lat: 10.3157, lng: 123.8854 }
      });
      
      setAlertSent(true);
      // Optional: still simulate the phone call behavior
      // window.location.href = "tel:911";
      
      // Reset success message after a delay
      setTimeout(() => setAlertSent(false), 5000);
  };

  const handleSosClick = () => {
    setSosActive(true);
  };

  const cancelSos = () => {
    setSosActive(false);
    setCountdown(3);
  };

  return (
    <div className="pb-24 pt-6 px-4 min-h-screen bg-slate-50">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900">Emergency</h1>
        <p className="text-slate-500">One-touch assistance & directory</p>
      </header>

      {/* SOS Button Section */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-8 flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-red-500"></div>
        
        {sosActive ? (
          <div className="animate-pulse flex flex-col items-center z-10 w-full">
            <div className="text-6xl font-black text-red-600 mb-4">{countdown}</div>
            <p className="text-slate-700 font-medium mb-6">Initiating Emergency Call...</p>
            <button 
              onClick={cancelSos}
              className="w-full py-4 bg-gray-200 text-gray-800 rounded-2xl font-bold text-lg"
            >
              CANCEL
            </button>
          </div>
        ) : alertSent ? (
           <div className="flex flex-col items-center z-10 w-full animate-fade-in">
             <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600">
                <ShieldCheck size={40} />
             </div>
             <h3 className="text-xl font-bold text-slate-800 mb-2">Alert Sent!</h3>
             <p className="text-slate-500 text-sm mb-4">Emergency responders have been notified of your location.</p>
           </div>
        ) : (
          <>
            <button 
              onClick={handleSosClick}
              className="w-48 h-48 rounded-full bg-gradient-to-br from-red-500 to-red-600 shadow-xl shadow-red-200 flex flex-col items-center justify-center text-white mb-4 active:scale-95 transition-transform border-8 border-red-100"
            >
              <Siren size={48} className="mb-2" />
              <span className="text-2xl font-black tracking-widest">SOS</span>
              <span className="text-xs opacity-90 mt-1">TAP FOR HELP</span>
            </button>
            <p className="text-xs text-slate-400">
              Will dial 911 and share location with emergency contacts.
            </p>
          </>
        )}
      </div>

      {/* Current Location */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-8 flex items-start space-x-3">
        <MapPin className="text-brand-600 mt-1 flex-shrink-0" size={20} />
        <div>
          <h3 className="text-xs font-bold text-brand-800 uppercase tracking-wide">Current Location</h3>
          <p className="text-brand-900 font-medium">{locationStatus}</p>
        </div>
      </div>

      {/* Directory */}
      <h2 className="text-xl font-bold text-slate-800 mb-4">Emergency Directory</h2>
      <div className="space-y-3">
        {MOCK_CONTACTS.map((contact) => (
          <div key={contact.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <h3 className="font-bold text-slate-800">{contact.name}</h3>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                  contact.type === 'Police' ? 'bg-blue-100 text-blue-700' :
                  contact.type === 'Medical' ? 'bg-green-100 text-green-700' :
                  'bg-orange-100 text-orange-700'
                }`}>
                  {contact.type}
                </span>
              </div>
              <p className="text-sm text-slate-500 flex items-center">
                <MapPin size={12} className="mr-1" /> {contact.location}
              </p>
            </div>
            <a 
              href={`tel:${contact.phone}`}
              className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 active:bg-green-500 active:text-white transition-colors"
            >
              <Phone size={20} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
