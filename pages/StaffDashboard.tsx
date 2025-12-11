
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useAttractions } from '../contexts/AttractionContext';
import { useAdvisories } from '../contexts/AdvisoryContext';
import { Plus, Trash2, MapPin, Image as ImageIcon, ShieldAlert, FileText, User, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Attraction } from '../types';

export const StaffDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { attractions, addAttraction, deleteAttraction } = useAttractions();
  const { advisories, addAdvisory, removeAdvisory } = useAdvisories();

  const [activeTab, setActiveTab] = useState<'Attractions' | 'Alerts'>('Attractions');
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Attraction Form State
  const [attractionForm, setAttractionForm] = useState({
    name: '',
    category: 'Nature' as Attraction['category'],
    description: '',
    location: '',
    image: '',
    safetyLevel: 'Safe' as Attraction['safetyLevel'],
    rating: 4.5,
    latitude: 10.3157,
    longitude: 123.8854
  });

  // Advisory Form State
  const [advisoryForm, setAdvisoryForm] = useState({
    title: '',
    message: '',
    type: 'Weather' as const,
    severity: 'Low' as const
  });

  const handleAttractionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAttraction({
      ...attractionForm,
      // Use placeholder if image is empty
      image: attractionForm.image || `https://picsum.photos/800/600?random=${Date.now()}`
    });
    setAttractionForm({
      name: '',
      category: 'Nature',
      description: '',
      location: '',
      image: '',
      safetyLevel: 'Safe',
      rating: 4.5,
      latitude: 10.3157,
      longitude: 123.8854
    });
    setIsFormOpen(false);
  };

  const handleAdvisorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAdvisory(advisoryForm);
    setAdvisoryForm({ title: '', message: '', type: 'Weather', severity: 'Low' });
    setIsFormOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Header */}
      <header className="bg-brand-700 text-white p-6 shadow-lg mb-6">
        <div className="flex justify-between items-center">
            <div>
                <h1 className="text-xl font-bold uppercase tracking-wider">Tourism Staff</h1>
                <p className="text-brand-200 text-xs">{user?.agency || 'Cebu Tourism Office'}</p>
            </div>
            <button 
                onClick={() => navigate('/profile')}
                className="bg-brand-800 p-2 rounded-lg hover:bg-brand-900 transition-colors"
            >
                <User size={20} />
            </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="px-4 mb-6">
        <div className="flex p-1 bg-slate-200 rounded-xl">
            <button 
                onClick={() => { setActiveTab('Attractions'); setIsFormOpen(false); }}
                className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${activeTab === 'Attractions' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'}`}
            >
                Manage Attractions
            </button>
            <button 
                onClick={() => { setActiveTab('Alerts'); setIsFormOpen(false); }}
                className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${activeTab === 'Alerts' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'}`}
            >
                Safety Alerts
            </button>
        </div>
      </div>

      <div className="px-4">
        {/* Action Bar */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-slate-800">{activeTab === 'Attractions' ? 'Attraction List' : 'Active Advisories'}</h2>
          <button 
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="flex items-center gap-1 text-sm font-bold text-brand-600 bg-white px-3 py-2 rounded-lg shadow-sm border border-slate-200 active:scale-95 transition-transform"
          >
            <Plus size={16} /> {activeTab === 'Attractions' ? 'Add Place' : 'New Alert'}
          </button>
        </div>

        {/* Forms */}
        {isFormOpen && (
            <div className="bg-white p-4 rounded-xl shadow-md mb-6 animate-fade-in border border-slate-100">
                <h3 className="font-bold text-slate-700 mb-3 border-b border-slate-100 pb-2">
                    {activeTab === 'Attractions' ? 'Add New Attraction' : 'Post Safety Advisory'}
                </h3>
                
                {activeTab === 'Attractions' ? (
                    <form onSubmit={handleAttractionSubmit} className="space-y-3">
                        <input 
                            type="text" placeholder="Attraction Name" required className="w-full border border-slate-200 rounded-lg p-2.5 text-sm"
                            value={attractionForm.name} onChange={e => setAttractionForm({...attractionForm, name: e.target.value})}
                        />
                        <div className="flex gap-2">
                            <select className="flex-1 border border-slate-200 rounded-lg p-2.5 text-sm bg-white"
                                value={attractionForm.category} onChange={e => setAttractionForm({...attractionForm, category: e.target.value as any})}
                            >
                                <option value="Nature">Nature</option>
                                <option value="Historical">Historical</option>
                                <option value="Beach">Beach</option>
                                <option value="Urban">Urban</option>
                            </select>
                            <select className="flex-1 border border-slate-200 rounded-lg p-2.5 text-sm bg-white"
                                value={attractionForm.safetyLevel} onChange={e => setAttractionForm({...attractionForm, safetyLevel: e.target.value as any})}
                            >
                                <option value="Safe">Safe</option>
                                <option value="Caution">Caution</option>
                                <option value="High Risk">High Risk</option>
                            </select>
                        </div>
                        <input 
                            type="text" placeholder="Location (e.g., Oslob, Cebu)" required className="w-full border border-slate-200 rounded-lg p-2.5 text-sm"
                            value={attractionForm.location} onChange={e => setAttractionForm({...attractionForm, location: e.target.value})}
                        />
                        <input 
                            type="text" placeholder="Image URL (Optional)" className="w-full border border-slate-200 rounded-lg p-2.5 text-sm"
                            value={attractionForm.image} onChange={e => setAttractionForm({...attractionForm, image: e.target.value})}
                        />
                        <textarea 
                            placeholder="Description..." required className="w-full border border-slate-200 rounded-lg p-2.5 text-sm h-24"
                            value={attractionForm.description} onChange={e => setAttractionForm({...attractionForm, description: e.target.value})}
                        />
                        <div className="flex gap-2 pt-2">
                            <button type="button" onClick={() => setIsFormOpen(false)} className="flex-1 py-3 text-slate-500 font-bold text-sm">Cancel</button>
                            <button type="submit" className="flex-1 bg-brand-600 text-white py-3 rounded-lg font-bold text-sm hover:bg-brand-700">Add Attraction</button>
                        </div>
                    </form>
                ) : (
                    <form onSubmit={handleAdvisorySubmit} className="space-y-3">
                        <input 
                            type="text" placeholder="Alert Title" required className="w-full border border-slate-200 rounded-lg p-2.5 text-sm"
                            value={advisoryForm.title} onChange={e => setAdvisoryForm({...advisoryForm, title: e.target.value})}
                        />
                         <div className="flex gap-2">
                            <select className="flex-1 border border-slate-200 rounded-lg p-2.5 text-sm bg-white"
                                value={advisoryForm.type} onChange={e => setAdvisoryForm({...advisoryForm, type: e.target.value as any})}
                            >
                                <option value="Weather">Weather</option>
                                <option value="Security">Security</option>
                                <option value="Traffic">Traffic</option>
                            </select>
                            <select className="flex-1 border border-slate-200 rounded-lg p-2.5 text-sm bg-white"
                                value={advisoryForm.severity} onChange={e => setAdvisoryForm({...advisoryForm, severity: e.target.value as any})}
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                                <option value="Critical">Critical</option>
                            </select>
                        </div>
                        <textarea 
                            placeholder="Message..." required className="w-full border border-slate-200 rounded-lg p-2.5 text-sm h-24"
                            value={advisoryForm.message} onChange={e => setAdvisoryForm({...advisoryForm, message: e.target.value})}
                        />
                         <div className="flex gap-2 pt-2">
                            <button type="button" onClick={() => setIsFormOpen(false)} className="flex-1 py-3 text-slate-500 font-bold text-sm">Cancel</button>
                            <button type="submit" className="flex-1 bg-red-600 text-white py-3 rounded-lg font-bold text-sm hover:bg-red-700">Post Alert</button>
                        </div>
                    </form>
                )}
            </div>
        )}

        {/* Content Lists */}
        <div className="space-y-3 pb-10">
            {activeTab === 'Attractions' ? (
                attractions.map(attraction => (
                    <div key={attraction.id} className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 flex gap-3 relative group">
                        <img src={attraction.image} alt={attraction.name} className="w-20 h-20 rounded-lg object-cover bg-slate-200" />
                        <div className="flex-1">
                            <div className="flex justify-between items-start pr-8">
                                <h3 className="font-bold text-slate-800 text-sm">{attraction.name}</h3>
                            </div>
                            <p className="text-xs text-slate-500 mb-1">{attraction.location}</p>
                            <span className={`text-[10px] px-2 py-0.5 rounded border ${
                                attraction.safetyLevel === 'Safe' ? 'bg-green-50 text-green-700 border-green-200' :
                                attraction.safetyLevel === 'Caution' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                                'bg-red-50 text-red-700 border-red-200'
                            }`}>
                                {attraction.safetyLevel}
                            </span>
                        </div>
                        <button 
                            onClick={() => deleteAttraction(attraction.id)}
                            className="absolute top-3 right-3 p-2 bg-slate-50 rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))
            ) : (
                advisories.map(advisory => (
                    <div key={advisory.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 relative">
                        <div className="flex justify-between items-start mb-1">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                                advisory.severity === 'Critical' ? 'bg-red-100 text-red-700' :
                                advisory.severity === 'High' ? 'bg-orange-100 text-orange-700' :
                                advisory.severity === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-blue-100 text-blue-700'
                            }`}>
                                {advisory.type} • {advisory.severity}
                            </span>
                            <span className="text-xs text-slate-400">{advisory.timestamp}</span>
                        </div>
                        <h3 className="font-bold text-slate-800">{advisory.title}</h3>
                        <p className="text-sm text-slate-500">{advisory.message}</p>
                        <button 
                            onClick={() => removeAdvisory(advisory.id)}
                            className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors p-1"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))
            )}
            
            {activeTab === 'Attractions' && attractions.length === 0 && (
                <p className="text-center text-slate-400 py-10">No attractions listed yet.</p>
            )}
             {activeTab === 'Alerts' && advisories.length === 0 && (
                <p className="text-center text-slate-400 py-10">No active alerts.</p>
            )}
        </div>
      </div>
    </div>
  );
};
