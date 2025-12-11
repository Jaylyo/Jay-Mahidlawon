
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Navigation as NavIcon, MapPin, MoreVertical, Volume2, Layers, Crosshair, ArrowUp, X, Map as MapIcon } from 'lucide-react';
import { Attraction } from '../types';

export const GPSNavigationPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Initialize target from router state, default to a safe fallback if missing
  const [target, setTarget] = useState<Attraction>(() => location.state?.target || null);
  
  const [isNavigating, setIsNavigating] = useState(false);
  const [mapType, setMapType] = useState<'m' | 'k'>('m'); // m = map, k = satellite
  const [isPickingLocation, setIsPickingLocation] = useState(false);

  // Mock starting point for the route visualization (Fuente Osmeña Circle, Cebu)
  const START_LOCATION = "Fuente+Osmena+Circle,Cebu+City";

  useEffect(() => {
    if (!target && !location.state?.target) {
      navigate('/attractions');
    }
  }, [target, navigate, location.state]);

  if (!target) return null;

  const handleStartNavigation = () => {
    const newState = !isNavigating;
    setIsNavigating(newState);
    if (newState) {
        setIsPickingLocation(false);
        console.log("Navigation started");
    }
  };

  const openNativeMaps = () => {
     window.open(`https://www.google.com/maps/dir/?api=1&destination=${target.latitude},${target.longitude}`, '_blank');
  };

  const handleMapTap = (e: React.MouseEvent) => {
    if (!isPickingLocation) return;

    // Since we cannot get real coordinates from an iframe click without the JS API,
    // we simulate setting a "Custom Pin" by snapping to a nearby location for the prototype.
    // In a production app with Google Maps JS API, we would use event.latLng.
    
    // Simulate a new dropped pin location (e.g., Cebu IT Park)
    const newTarget: Attraction = {
        ...target,
        id: 'custom-pin-' + Date.now(),
        name: 'Custom Dropped Pin',
        location: 'Selected Location',
        latitude: 10.329 + (Math.random() * 0.01 - 0.005), // Add slight randomness
        longitude: 123.906 + (Math.random() * 0.01 - 0.005),
    };

    setTarget(newTarget);
    setIsPickingLocation(false);
  };

  return (
    <div className="h-screen w-full bg-slate-100 flex flex-col relative overflow-hidden">
      
      {/* 1. Header / Navigation Overlay */}
      {isNavigating ? (
        // ACTIVE NAVIGATION HEADER (Green Banner)
        <div className="absolute top-0 left-0 right-0 z-30 bg-green-600 text-white p-4 pt-6 rounded-b-3xl shadow-xl animate-slide-down">
            <div className="flex gap-4 items-start">
                <div className="mt-1">
                    <ArrowUp size={32} className="text-white/90" />
                </div>
                <div className="flex-1">
                    <p className="text-sm font-medium text-green-100 mb-1">Head Southwest</p>
                    <h2 className="text-2xl font-bold leading-none truncate pr-2">{target.name}</h2>
                </div>
                <button 
                    onClick={() => setIsNavigating(false)}
                    className="p-2 bg-black/10 rounded-full hover:bg-black/20"
                >
                    <X size={24} />
                </button>
            </div>
        </div>
      ) : (
        // STANDARD HEADER
        <div className="absolute top-0 left-0 right-0 z-20 p-4 pt-6 flex justify-between items-start pointer-events-none">
            <button 
                onClick={() => navigate(-1)}
                className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-700 pointer-events-auto active:scale-95 transition-transform"
            >
                <ArrowLeft size={20} />
            </button>
            
            {isPickingLocation && (
                <div className="pointer-events-auto bg-slate-800 text-white px-4 py-2 rounded-full shadow-lg text-sm font-bold animate-pulse">
                    Tap map to set location
                </div>
            )}

            <div className="flex gap-2 pointer-events-auto">
                <button className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-700">
                    <Volume2 size={20} />
                </button>
                <button className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-700">
                    <MoreVertical size={20} />
                </button>
            </div>
        </div>
      )}

      {/* 2. Map Area */}
      <div className="flex-1 bg-slate-200 relative w-full z-0 overflow-hidden">
         {/* Click Capture Overlay for "Set Pin" mode */}
         {isPickingLocation && (
            <div 
                onClick={handleMapTap}
                className="absolute inset-0 z-10 bg-black/10 cursor-crosshair flex items-center justify-center"
            >
                <div className="bg-white/80 backdrop-blur px-4 py-2 rounded-full text-xs font-bold text-slate-800 shadow-sm pointer-events-none">
                    Tap to drop pin
                </div>
            </div>
         )}

         {/* 
            Map Parameters:
            saddr = Start Address (renders route line)
            daddr = Destination Address
            t = Map Type (m=normal, k=satellite)
            z = Zoom
         */}
         <iframe 
            key={`${target.latitude}-${target.longitude}`} // Force re-render on target change
            title="Google Map Route"
            width="100%" 
            height="100%" 
            frameBorder="0" 
            style={{ border: 0 }}
            src={`https://maps.google.com/maps?saddr=${START_LOCATION}&daddr=${target.latitude},${target.longitude}&t=${mapType}&z=14&output=embed`}
            allowFullScreen
            className="absolute inset-0 w-full h-full"
         ></iframe>
        
        {/* Map Controls */}
        <div className={`absolute right-4 flex flex-col gap-3 transition-all duration-300 z-20 ${isNavigating ? 'bottom-48' : 'bottom-60'}`}>
            {!isNavigating && (
                <button 
                    onClick={() => setIsPickingLocation(!isPickingLocation)}
                    className={`w-10 h-10 rounded-full shadow-lg flex items-center justify-center transition-colors ${isPickingLocation ? 'bg-brand-600 text-white' : 'bg-white text-brand-600'}`}
                >
                    <MapIcon size={20} />
                </button>
            )}
            <button 
                onClick={() => setMapType(prev => prev === 'm' ? 'k' : 'm')}
                className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-700 active:bg-slate-50"
            >
                <Layers size={20} />
            </button>
            <button className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-blue-600 active:bg-slate-50">
                <Crosshair size={20} />
            </button>
        </div>
      </div>

      {/* 3. Bottom Control Panel */}
      <div className="bg-white rounded-t-3xl shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.1)] z-30 transition-all duration-300">
        
        {/* Handle Bar */}
        <div className="w-full flex justify-center pt-3 pb-1">
            <div className="w-12 h-1 bg-slate-200 rounded-full"></div>
        </div>

        <div className="px-6 pb-8 pt-2">
            {!isNavigating ? (
                // PRE-NAVIGATION STATE
                <>
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-xl font-bold text-slate-900 truncate max-w-[200px]">{target.name}</h2>
                            <div className="flex items-center text-slate-500 text-sm mt-1">
                                <MapPin size={14} className="mr-1 flex-shrink-0" />
                                <span className="truncate max-w-[200px]">{target.location}</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-2xl font-bold text-brand-600">
                                {isPickingLocation ? '--' : '25 min'}
                            </div>
                            <div className="text-xs font-bold text-slate-400">
                                {isPickingLocation ? '--' : '12.5 km'}
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button 
                            onClick={openNativeMaps}
                            className="bg-slate-100 text-slate-700 py-4 px-6 rounded-2xl font-bold hover:bg-slate-200 transition-colors text-sm"
                        >
                            Open in Maps
                        </button>
                        <button 
                            onClick={handleStartNavigation}
                            disabled={isPickingLocation}
                            className="flex-1 py-4 rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all active:scale-[0.98] bg-brand-600 text-white hover:bg-brand-700 shadow-brand-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <NavIcon size={20} className="fill-current" /> Start
                        </button>
                    </div>
                </>
            ) : (
                // ACTIVE NAVIGATION STATE
                <div className="flex items-center justify-between">
                    <div>
                        <div className="text-3xl font-black text-slate-900">25 <span className="text-lg font-bold text-slate-500">min</span></div>
                        <div className="flex items-center gap-2 text-sm">
                            <span className="font-bold text-green-600">12:45 PM ETA</span>
                            <span className="text-slate-400">• 12.5 km</span>
                        </div>
                    </div>
                    <button 
                        onClick={() => setIsNavigating(false)}
                        className="bg-red-50 text-red-600 px-6 py-3 rounded-xl font-bold text-sm border border-red-100"
                    >
                        Exit
                    </button>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};
