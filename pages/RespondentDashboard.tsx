
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useIncidents } from '../contexts/IncidentContext';
import { MapPin, Phone, CheckCircle, Clock, AlertTriangle, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Incident } from '../types';

export const RespondentDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { incidents, updateIncidentStatus } = useIncidents();
  const [activeTab, setActiveTab] = useState<'Active' | 'Resolved'>('Active');

  const handleNavigate = (incident: Incident) => {
    navigate('/navigation', {
      state: {
        target: {
          id: incident.id,
          name: `${incident.type} - ${incident.location}`,
          location: incident.location,
          latitude: incident.coordinates.lat,
          longitude: incident.coordinates.lng,
          // Mocking required fields for the navigation page type
          image: '',
          category: 'Urban',
          description: `Emergency response for ${incident.type}`,
          rating: 0,
          safetyLevel: 'High Risk'
        }
      }
    });
  };

  const filteredIncidents = incidents.filter(inc => 
    activeTab === 'Active' ? inc.status !== 'Resolved' : inc.status === 'Resolved'
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-6">
      <header className="bg-red-700 text-white p-6 shadow-lg">
        <div className="flex justify-between items-center">
            <div>
                <h1 className="text-xl font-bold uppercase tracking-wider">Emergency Response</h1>
                <p className="text-red-200 text-xs">Unit: Alpha-1 • Cebu City</p>
            </div>
            <button 
                onClick={() => navigate('/profile')}
                className="bg-red-800 p-2 rounded-lg hover:bg-red-900 transition-colors"
            >
                <User size={20} />
            </button>
        </div>
      </header>

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-0 bg-white border-b border-slate-200">
        <div className="p-4 text-center border-r border-slate-100">
            <div className="text-2xl font-black text-red-600">
                {incidents.filter(i => i.status === 'Pending').length}
            </div>
            <div className="text-[10px] text-slate-500 uppercase font-bold">Pending</div>
        </div>
        <div className="p-4 text-center border-r border-slate-100">
            <div className="text-2xl font-black text-orange-500">
                {incidents.filter(i => i.status === 'Acknowledged').length}
            </div>
            <div className="text-[10px] text-slate-500 uppercase font-bold">Active</div>
        </div>
        <div className="p-4 text-center">
            <div className="text-2xl font-black text-green-600">
                {incidents.filter(i => i.status === 'Resolved').length}
            </div>
            <div className="text-[10px] text-slate-500 uppercase font-bold">Resolved</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex p-4 gap-2">
        <button 
            onClick={() => setActiveTab('Active')}
            className={`flex-1 py-2 rounded-lg font-bold text-sm transition-colors ${activeTab === 'Active' ? 'bg-slate-800 text-white' : 'bg-white text-slate-500 border border-slate-200'}`}
        >
            Active Incidents
        </button>
        <button 
            onClick={() => setActiveTab('Resolved')}
            className={`flex-1 py-2 rounded-lg font-bold text-sm transition-colors ${activeTab === 'Resolved' ? 'bg-slate-800 text-white' : 'bg-white text-slate-500 border border-slate-200'}`}
        >
            History
        </button>
      </div>

      {/* List */}
      <div className="px-4 space-y-4">
        {filteredIncidents.length === 0 ? (
             <div className="text-center py-12 text-slate-400">
                 <CheckCircle size={48} className="mx-auto mb-2 opacity-20" />
                 <p>No incidents found.</p>
             </div>
        ) : (
            filteredIncidents.map(incident => (
                <div key={incident.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
                    {incident.status === 'Pending' && (
                        <div className="absolute top-0 left-0 w-1 h-full bg-red-500 animate-pulse"></div>
                    )}
                    <div className="p-4">
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                        incident.type === 'SOS' ? 'bg-red-100 text-red-700' :
                                        incident.type === 'Accident' ? 'bg-orange-100 text-orange-700' :
                                        'bg-blue-100 text-blue-700'
                                    }`}>
                                        {incident.type}
                                    </span>
                                    <span className="text-xs text-slate-400 flex items-center">
                                        <Clock size={10} className="mr-1" /> {incident.timestamp}
                                    </span>
                                </div>
                                <h3 className="font-bold text-slate-900">{incident.location}</h3>
                            </div>
                            {incident.status === 'Pending' && (
                                <AlertTriangle className="text-red-500 animate-bounce" size={20} />
                            )}
                        </div>

                        <div className="bg-slate-50 p-3 rounded-lg mb-4 text-sm">
                            <p className="text-slate-600"><span className="font-bold">Reporter:</span> {incident.reporter}</p>
                            <p className="text-slate-600 flex items-center gap-1 mt-1">
                                <MapPin size={14} className="text-slate-400" /> 
                                {incident.coordinates.lat}, {incident.coordinates.lng}
                            </p>
                        </div>

                        <div className="flex gap-2">
                            {incident.status === 'Pending' && (
                                <button 
                                    onClick={() => updateIncidentStatus(incident.id, 'Acknowledged')}
                                    className="flex-1 bg-red-600 text-white py-2.5 rounded-lg font-bold text-sm shadow-sm active:bg-red-700 transition-colors"
                                >
                                    Acknowledge
                                </button>
                            )}
                            {incident.status === 'Acknowledged' && (
                                <button 
                                    onClick={() => updateIncidentStatus(incident.id, 'Resolved')}
                                    className="flex-1 bg-green-600 text-white py-2.5 rounded-lg font-bold text-sm shadow-sm active:bg-green-700 transition-colors"
                                >
                                    Mark Resolved
                                </button>
                            )}
                             <button className="w-10 h-10 flex items-center justify-center bg-slate-100 text-slate-600 rounded-lg">
                                <Phone size={18} />
                            </button>
                            <button 
                                onClick={() => handleNavigate(incident)}
                                className="w-10 h-10 flex items-center justify-center bg-slate-100 text-slate-600 rounded-lg hover:bg-brand-50 hover:text-brand-600 transition-colors"
                            >
                                <MapPin size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            ))
        )}
      </div>
    </div>
  );
};
