
import React, { useState, useEffect } from 'react';
import { MapPin, Bell, Shield, Cloud, Navigation as NavIcon, AlertTriangle, ArrowRight, X, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAttractions } from '../contexts/AttractionContext';
import { useAdvisories } from '../contexts/AdvisoryContext';
import { useAuth } from '../contexts/AuthContext';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { attractions } = useAttractions();
  const { advisories } = useAdvisories();
  const [showNotification, setShowNotification] = useState(false);

  // Get the most recently added attraction (index 0)
  const featuredAttraction = attractions.length > 0 ? attractions[0] : null;

  // Get the most recent advisory (index 0 is newest)
  const latestAdvisory = advisories.length > 0 ? advisories[0] : null;
  const activeAlertsCount = advisories.length;

  // Determine severity level for UI styling
  const isCritical = latestAdvisory?.severity === 'High' || latestAdvisory?.severity === 'Critical';
  const isWarning = latestAdvisory?.severity === 'Medium' || latestAdvisory?.severity === 'Low';

  useEffect(() => {
    // If there's a new advisory (timestamp 'Just now'), show the toast notification
    if (latestAdvisory && latestAdvisory.timestamp === 'Just now') {
        setShowNotification(true);
        const timer = setTimeout(() => setShowNotification(false), 6000); // Auto hide after 6s
        return () => clearTimeout(timer);
    }
  }, [latestAdvisory]);

  const handleNavigateRecommended = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (featuredAttraction) {
        navigate('/navigation', {
            state: {
                target: featuredAttraction
            }
        });
    }
  };

  const handleCardClick = () => {
      if (featuredAttraction) {
          navigate(`/attraction/${featuredAttraction.id}`);
      } else {
          navigate('/attractions');
      }
  };

  return (
    <div className="pb-24 pt-6 px-4 min-h-screen bg-slate-50 relative">
      
      {/* Simulation of Push Notification Toast */}
      {showNotification && latestAdvisory && (
        <div className="fixed top-4 left-4 right-4 z-50 animate-slide-down">
            <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-4 border border-slate-200 flex gap-3 items-start">
                <div className={`p-2.5 rounded-full flex-shrink-0 ${isCritical ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'}`}>
                    <Bell size={20} fill="currentColor" />
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wide mb-0.5">
                            New {latestAdvisory.type} Alert
                        </p>
                        <span className="text-[10px] text-slate-400">Now</span>
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm leading-tight mb-1">{latestAdvisory.title}</h4>
                    <p className="text-xs text-slate-600 line-clamp-2">{latestAdvisory.message}</p>
                </div>
                <button 
                    onClick={() => setShowNotification(false)} 
                    className="text-slate-400 hover:text-slate-600 -mr-1 -mt-1 p-1"
                >
                    <X size={18} />
                </button>
            </div>
        </div>
      )}

      {/* Top Bar */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-100 border-2 border-brand-200 overflow-hidden">
                <img src={`https://ui-avatars.com/api/?name=${user?.name || 'Tourist'}&background=0ea5e9&color=fff`} alt="User" className="w-full h-full object-cover" />
            </div>
            <div>
                <p className="text-xs text-slate-500">Welcome to Cebu,</p>
                <h2 className="font-bold text-slate-900">{user?.name ? user.name.split(' ')[0] : 'Guest'}!</h2>
            </div>
        </div>
        <button 
            onClick={() => navigate('/safety')}
            className="relative p-2 rounded-full bg-white text-slate-600 shadow-sm border border-slate-100 active:bg-slate-50"
        >
            <Bell size={20} />
            {activeAlertsCount > 0 && (
                <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            )}
        </button>
      </div>

      {/* Dynamic Status Card */}
      {latestAdvisory ? (
         <div className={`rounded-3xl p-6 text-white shadow-lg mb-8 relative overflow-hidden transition-colors duration-500 ${
            isCritical 
            ? 'bg-red-600 shadow-red-200' 
            : 'bg-amber-500 shadow-amber-200'
         }`}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
            <div className="relative z-10">
                <div className={`flex items-center space-x-2 text-sm font-medium mb-1 ${isCritical ? 'text-red-100' : 'text-amber-100'}`}>
                    {isCritical ? <AlertTriangle size={16} /> : <Info size={16} />}
                    <span className="uppercase tracking-wider font-bold text-xs">{latestAdvisory.type} Advisory</span>
                </div>
                <h3 className="text-2xl font-bold mb-2 leading-tight">{latestAdvisory.title}</h3>
                <p className={`text-sm opacity-90 mb-6 max-w-[90%] line-clamp-2 ${isCritical ? 'text-red-100' : 'text-amber-50'}`}>
                    {latestAdvisory.message}
                </p>
                <div className="flex gap-3">
                    <button 
                        onClick={() => navigate('/emergency')}
                        className={`flex-1 bg-white py-3 rounded-xl font-bold text-sm shadow-sm active:bg-slate-50 transition-colors ${
                            isCritical ? 'text-red-700' : 'text-amber-600'
                        }`}
                    >
                        Emergency
                    </button>
                    <button 
                        onClick={() => navigate('/safety')}
                        className={`flex-1 text-white border py-3 rounded-xl font-bold text-sm transition-colors ${
                            isCritical 
                            ? 'bg-red-700 border-red-400 active:bg-red-800' 
                            : 'bg-amber-600 border-amber-400 active:bg-amber-700'
                        }`}
                    >
                        View Details
                    </button>
                </div>
            </div>
         </div>
      ) : (
          <div className="bg-brand-600 rounded-3xl p-6 text-white shadow-lg shadow-brand-200 mb-8 relative overflow-hidden transition-colors duration-500">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
            <div className="relative z-10">
                <div className="flex items-center space-x-2 text-brand-100 text-sm font-medium mb-1">
                    <Shield size={16} />
                    <span>Safety Status</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">Good Condition</h3>
                <p className="text-brand-100 text-sm opacity-90 mb-6 max-w-[80%]">
                    Weather is clear. No major traffic incidents reported in tourist zones.
                </p>
                <div className="flex gap-3">
                    <button 
                        onClick={() => navigate('/emergency')}
                        className="flex-1 bg-white text-brand-700 py-3 rounded-xl font-bold text-sm shadow-sm active:bg-brand-50 transition-colors"
                    >
                        Emergency
                    </button>
                    <button 
                        onClick={() => navigate('/safety')}
                        className="flex-1 bg-brand-700 text-white border border-brand-500 py-3 rounded-xl font-bold text-sm active:bg-brand-800 transition-colors"
                    >
                        Advisories
                    </button>
                </div>
            </div>
          </div>
      )}

      {/* Feature Grid */}
      <h3 className="font-bold text-slate-800 text-lg mb-4">Quick Access</h3>
      <div className="grid grid-cols-2 gap-4 mb-8">
        <QuickCard 
            icon={<NavIcon className="text-blue-500" />} 
            title="Attractions" 
            desc="Explore Places"
            color="bg-blue-50"
            onClick={() => navigate('/attractions')}
        />
        <QuickCard 
            icon={<Cloud className="text-indigo-500" />} 
            title="Weather" 
            desc="Forecasts"
            color="bg-indigo-50"
            onClick={() => navigate('/safety')}
        />
        <QuickCard 
            icon={<MapPin className="text-orange-500" />} 
            title="Near Me" 
            desc="Hospitals & Police"
            color="bg-orange-50"
            onClick={() => navigate('/emergency')}
        />
        <QuickCard 
            icon={<Shield className="text-emerald-500" />} 
            title="Safety Tips" 
            desc="Tourist Guides"
            color="bg-emerald-50"
            onClick={() => navigate('/safety')}
        />
      </div>

      {/* Suggested Place - Dynamic from Context */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-800 text-lg">
                {attractions.length > 4 ? 'Newest Addition' : 'Recommended Visit'}
            </h3>
            <button onClick={() => navigate('/attractions')} className="text-brand-600 text-xs font-bold">See All</button>
        </div>
        
        {featuredAttraction ? (
            <div 
                onClick={handleCardClick}
                className="h-56 rounded-3xl relative overflow-hidden group cursor-pointer shadow-md"
            >
                <img 
                    src={featuredAttraction.image} 
                    alt={featuredAttraction.name} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105 duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                
                {/* New Badge */}
                <div className="absolute top-4 left-4 bg-brand-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg shadow-sm">
                    FEATURED
                </div>

                <div className="absolute bottom-5 left-5 right-16 text-white">
                    <h4 className="font-bold text-xl mb-1 leading-tight">{featuredAttraction.name}</h4>
                    <p className="text-white/80 text-sm line-clamp-1">{featuredAttraction.description}</p>
                    <div className="flex items-center gap-2 mt-2">
                         <span className={`text-[10px] px-2 py-0.5 rounded border border-white/20 bg-white/10 backdrop-blur-md`}>
                            {featuredAttraction.category}
                        </span>
                    </div>
                </div>
                
                <button 
                    onClick={handleNavigateRecommended}
                    className="absolute bottom-5 right-5 w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-600 shadow-lg active:scale-95 transition-transform hover:bg-brand-50"
                >
                    <NavIcon size={24} className="ml-1" />
                </button>
            </div>
        ) : (
            <div className="h-48 rounded-3xl bg-slate-200 flex items-center justify-center text-slate-400">
                <p>No attractions available.</p>
            </div>
        )}
      </div>
    </div>
  );
};

const QuickCard: React.FC<{icon: React.ReactNode, title: string, desc: string, color: string, onClick: () => void}> = ({ icon, title, desc, color, onClick }) => (
    <button onClick={onClick} className={`${color} p-4 rounded-2xl flex flex-col items-start transition-transform active:scale-95 text-left w-full hover:shadow-sm`}>
        <div className="p-2 bg-white rounded-xl shadow-sm mb-3">
            {icon}
        </div>
        <span className="font-bold text-slate-800 text-sm">{title}</span>
        <span className="text-slate-500 text-xs">{desc}</span>
    </button>
)
